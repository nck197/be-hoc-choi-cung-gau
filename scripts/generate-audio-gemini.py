# Sinh gói giọng đọc diễn cảm tự nhiên bằng Google Gemini 2.5 Flash TTS (miễn phí qua Google AI Studio)
# - Đọc GEMINI_API_KEY từ biến môi trường hoặc file .env (đã nằm trong .gitignore)
# - Hỗ trợ gộp nhiều câu trong 1 request + tự động cắt theo khoảng lặng PCM để tiết kiệm tối đa hạn mức miễn phí
# - Nén trực tiếp PCM 24kHz -> MP3 64kbps bằng lameenc

import base64
import hashlib
import json
import math
import os
import struct
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path
import lameenc

ROOT = Path(__file__).resolve().parent.parent
PHRASES_FILE = ROOT / "scripts" / "phrases.json"
AUDIO_DIR = ROOT / "public" / "audio"
MANIFEST_FILE = ROOT / "src" / "data" / "audioManifest.js"
STATE_FILE = ROOT / "scripts" / ".gemini_done.json"

MODEL = "gemini-2.5-flash-preview-tts"
SAMPLE_RATE = 24000
DEFAULT_VOICE = "Sulafat"  # Giọng nữ ấm áp, tươi cười tự nhiên (có thể chọn Sulafat, Leda, Aoede)


def load_api_key() -> str:
    key = os.environ.get("GEMINI_API_KEY", "").strip()
    if key:
        return key
    env_file = ROOT / ".env"
    if env_file.exists():
        for line in env_file.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if line.startswith("GEMINI_API_KEY="):
                return line.split("=", 1)[1].strip().strip('"').strip("'")
    return ""


def clip_filename(lang: str, key: str) -> str:
    h = hashlib.sha1(key.encode("utf-8")).hexdigest()[:10]
    return f"{lang}_{h}.mp3"


def encode_pcm_to_mp3(pcm_bytes: bytes, out_path: Path):
    encoder = lameenc.Encoder()
    encoder.set_bit_rate(64)
    encoder.set_in_sample_rate(SAMPLE_RATE)
    encoder.set_channels(1)
    encoder.set_quality(2)
    mp3_data = encoder.encode(pcm_bytes) + encoder.flush()
    out_path.write_bytes(mp3_data)


def call_gemini_tts(api_key: str, prompt_text: str, voice_name: str = DEFAULT_VOICE) -> bytes:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
    payload = {
        "contents": [{"parts": [{"text": prompt_text}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {
                    "prebuiltVoiceConfig": {
                        "voiceName": voice_name
                    }
                }
            },
        },
    }
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=data,
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": api_key,
        },
        method="POST",
    )
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=90) as resp:
                body = json.loads(resp.read().decode("utf-8"))
            parts = body["candidates"][0]["content"]["parts"]
            for p in parts:
                inline = p.get("inlineData") or p.get("inline_data")
                if inline and inline.get("data"):
                    return base64.b64decode(inline["data"])
            raise RuntimeError("No audio data in Gemini response")
        except urllib.error.HTTPError as e:
            err_body = e.read().decode("utf-8", errors="ignore")
            if e.code == 429:
                wait_s = 22 * (attempt + 1)
                print(f"  [Rate limit 429] Waiting {wait_s}s...", flush=True)
                time.sleep(wait_s)
                continue
            raise RuntimeError(f"HTTP {e.code}: {err_body[:300]}")
        except Exception as e:
            if attempt == 3:
                raise
            print(f"  [Retry {attempt + 1}] {e}", flush=True)
            time.sleep(4 * (attempt + 1))
    raise RuntimeError("Exceeded retries")


def split_pcm_by_silence(pcm_bytes: bytes, expected_count: int) -> list[bytes] | None:
    """Tách luồng PCM 24kHz 16-bit thành từng đoạn theo khoảng lặng dài nhất."""
    samples = struct.unpack(f"<{len(pcm_bytes) // 2}h", pcm_bytes)
    win = int(SAMPLE_RATE * 0.02)  # cửa sổ 20ms
    rms = []
    for i in range(0, len(samples) - win, win):
        seg = samples[i : i + win]
        val = math.sqrt(sum(s * s for s in seg) / win)
        rms.append(val)

    # Tìm ngưỡng yên lặng (200..450)
    thresh = 320.0
    silent = [r < thresh for r in rms]

    # Tìm các vùng âm thanh (non-silent) ghép các khe nhỏ < 0.75s (37 cửa sổ)
    # để khoảng nghỉ ngắn bên trong 1 câu không bị cắt nhầm!
    min_gap_wins = 40  # >= 0.80 giây im lặng mới là ranh giới giữa 2 câu
    speech_blocks = []
    in_speech = False
    start = 0
    for idx, is_sil in enumerate(silent):
        if not is_sil and not in_speech:
            in_speech = True
            start = idx
        elif is_sil and in_speech:
            in_speech = False
            speech_blocks.append([start, idx])
    if in_speech:
        speech_blocks.append([start, len(silent)])

    # Gộp các block cách nhau < min_gap_wins
    merged = []
    for blk in speech_blocks:
        if not merged or blk[0] - merged[-1][1] >= min_gap_wins:
            merged.append(blk)
        else:
            merged[-1][1] = blk[1]

    # Lọc tạp âm quá ngắn (< 0.25s = 12 cửa sổ)
    merged = [b for b in merged if (b[1] - b[0]) >= 12]

    if len(merged) != expected_count:
        return None

    pad = int(SAMPLE_RATE * 0.08)  # 80ms đệm đầu/cuối mượt mà
    chunks = []
    for s_win, e_win in merged:
        s_idx = max(0, s_win * win - pad)
        e_idx = min(len(samples), e_win * win + pad)
        chunks.append(struct.pack(f"<{e_idx - s_idx}h", *samples[s_idx:e_idx]))
    return chunks


def build_batch_prompt(lang: str, items: list[dict]) -> str:
    lines = "\n".join(f"{i + 1}. {it['text']}" for i, it in enumerate(items))
    if lang == "vi":
        return (
            "Hãy đóng vai một cô giáo mầm non Việt Nam có giọng nói ngọt ngào, ấm áp, tươi cười và đầy yêu thương khi trò chuyện cùng bé 1 đến 5 tuổi.\n"
            "Đọc chậm rãi, rõ từng chữ, có ngữ điệu vui tươi tự nhiên (khi gặp tiếng kêu động vật như gâu gâu, meo meo, cạp cạp, ò ó o, ụt ịt... hãy giả giọng vui nhộn dễ thương cho bé thích thú).\n"
            "CHỈ đọc đúng nội dung từng dòng bên dưới, KHÔNG đọc số thứ tự.\n"
            "QUAN TRỌNG: Sau mỗi dòng, hãy im lặng hoàn toàn khoảng 1.5 giây rồi mới đọc dòng tiếp theo:\n\n"
            f"{lines}"
        )
    return (
        "Act as a warm, cheerful, smiling preschool teacher talking gently to a 1 to 5 year old child.\n"
        "Speak slowly, clearly, and playfully with lively expression (make cute playful animal sounds naturally when reading woof, meow, quack, moo, oink, roar, etc.).\n"
        "Read ONLY the text of each line below — DO NOT read the line numbers.\n"
        "IMPORTANT: Pause in complete silence for about 1.5 seconds between each line:\n\n"
        f"{lines}"
    )


def build_single_prompt(lang: str, text: str) -> str:
    if lang == "vi":
        return (
            "Đóng vai cô giáo mầm non Việt Nam giọng ngọt ngào, ấm áp, tươi cười, nói chậm rãi rõ chữ với em bé nhỏ "
            "(giả tiếng con vật thật dễ thương nếu có). Chỉ đọc đúng câu sau:\n"
            f"{text}"
        )
    return (
        "Act as a warm, smiling, playful preschool teacher speaking slowly and clearly to a toddler "
        "(make cute playful animal sounds if present). Speak only this exact line:\n"
        f"{text}"
    )


def sync_manifest(phrases: list[dict]):
    manifest = {}
    for p in phrases:
        fname = clip_filename(p["lang"], p["key"])
        fp = AUDIO_DIR / fname
        if fp.exists() and fp.stat().st_size > 1000:
            manifest[p["key"]] = f"./audio/{fname}"
    js_content = (
        "// Tự động sinh (Google Gemini 2.5 Flash TTS + fallback)\n"
        f"export const AUDIO_MANIFEST = {json.dumps(manifest, ensure_ascii=False, indent=2)};\n"
    )
    MANIFEST_FILE.write_text(js_content, encoding="utf-8")


def main():
    api_key = load_api_key()
    if not api_key:
        print("ERROR: Missing GEMINI_API_KEY in environment or .env file.", file=sys.stderr)
        sys.exit(1)

    voice = DEFAULT_VOICE
    for arg in sys.argv[1:]:
        if arg.startswith("--voice="):
            voice = arg.split("=", 1)[1]

    if "--test" in sys.argv:
        # Tạo 2 mẫu nghe thử nhanh để kiểm chứng chất lượng giọng trước khi sinh hàng loạt
        samples = [
            ("vi", "Ồ! Đây là bạn Chó con! Gâu, gâu, gâu!", ROOT / "scripts" / "preview_gemini_vi_dog.mp3"),
            ("vi", "Cờ, a, ca, sắc, cá! Con cá!", ROOT / "scripts" / "preview_gemini_vi_van.mp3"),
        ]
        for lang, txt, outp in samples:
            print(f"Generating preview ({voice}): {txt}", flush=True)
            pcm = call_gemini_tts(api_key, build_single_prompt(lang, txt), voice)
            encode_pcm_to_mp3(pcm, outp)
            print(f"Saved {outp.name} ({outp.stat().st_size} bytes)", flush=True)
            time.sleep(2)
        return

    phrases = json.loads(PHRASES_FILE.read_text(encoding="utf-8"))
    done_keys = set(json.loads(STATE_FILE.read_text(encoding="utf-8"))) if STATE_FILE.exists() else set()

    # Hỗ trợ giới hạn nhóm ưu tiên: --scope=animals | --scope=vi | --scope=all
    scope = "animals"
    for arg in sys.argv[1:]:
        if arg.startswith("--scope="):
            scope = arg.split("=", 1)[1]

    if scope == "animals":
        targets = [p for p in phrases if p.get("expressive") and p["key"] not in done_keys]
    elif scope == "vi":
        targets = [p for p in phrases if p["lang"] == "vi" and p["key"] not in done_keys]
    else:
        targets = [p for p in phrases if p["key"] not in done_keys]

    print(f"Scope={scope}, Voice={voice}, Pending={len(targets)} phrases", flush=True)

    # Xử lý theo lô 6 câu/request để nằm gọn trong hạn mức miễn phí & cắt chính xác cao
    by_lang = {"vi": [t for t in targets if t["lang"] == "vi"], "en": [t for t in targets if t["lang"] == "en"]}
    batch_size = 6

    for lang, items in by_lang.items():
        for i in range(0, len(items), batch_size):
            batch = items[i : i + batch_size]
            print(f"[{lang.upper()}] Batch {i // batch_size + 1} ({len(batch)} clips)...", flush=True)
            try:
                pcm = call_gemini_tts(api_key, build_batch_prompt(lang, batch), voice)
                slices = split_pcm_by_silence(pcm, len(batch))
                if slices:
                    for item, chunk in zip(batch, slices):
                        outp = AUDIO_DIR / clip_filename(lang, item["key"])
                        encode_pcm_to_mp3(chunk, outp)
                        done_keys.add(item["key"])
                    STATE_FILE.write_text(json.dumps(sorted(done_keys), ensure_ascii=False, indent=2), encoding="utf-8")
                    print(f"  -> Sliced cleanly: {len(batch)}/{len(batch)} clips saved!", flush=True)
                    time.sleep(6.5)  # Tôn trọng giới hạn Free Tier RPM
                    continue
                else:
                    print("  -> Silence count mismatch, retrying per item...", flush=True)
            except Exception as e:
                print(f"  -> Batch error ({e}), falling back per item...", flush=True)

            # Fallback từng câu nếu batch không tách khớp số lượng
            for item in batch:
                try:
                    pcm1 = call_gemini_tts(api_key, build_single_prompt(lang, item["text"]), voice)
                    outp = AUDIO_DIR / clip_filename(lang, item["key"])
                    encode_pcm_to_mp3(pcm1, outp)
                    done_keys.add(item["key"])
                    STATE_FILE.write_text(json.dumps(sorted(done_keys), ensure_ascii=False, indent=2), encoding="utf-8")
                    print(f"    + Saved {item['key']}", flush=True)
                    time.sleep(6.5)
                except Exception as e1:
                    print(f"    ! Failed {item['key']}: {e1}", flush=True)

    sync_manifest(phrases)
    print(f"All done! Total Gemini-upgraded clips: {len(done_keys)}", flush=True)


if __name__ == "__main__":
    main()
