# Sinh gói giọng đọc chất lượng cao MP3 (vi-VN-HoaiMyNeural & en-US-AnaNeural)
# Tự động tái sử dụng file đã sinh, có timeout từng request để không bị kẹt socket
import asyncio
import hashlib
import json
import sys
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
PHRASES_FILE = ROOT / "scripts" / "phrases.json"
AUDIO_DIR = ROOT / "public" / "audio"
MANIFEST_FILE = ROOT / "src" / "data" / "audioManifest.js"

VOICES = {
    "vi": ("vi-VN-HoaiMyNeural", "-6%"),
    "en": ("en-US-AnaNeural", "-5%"),
}

AUDIO_DIR.mkdir(parents=True, exist_ok=True)


def clip_filename(lang: str, key: str) -> str:
    h = hashlib.sha1(key.encode("utf-8")).hexdigest()[:10]
    return f"{lang}_{h}.mp3"


async def synth_one(sem: asyncio.Semaphore, item: dict, counter: dict) -> tuple[str, str, bool]:
    lang = item["lang"]
    text = item["text"]
    key = item["key"]
    fname = clip_filename(lang, key)
    out_path = AUDIO_DIR / fname

    if out_path.exists() and out_path.stat().st_size > 200:
        counter["done"] += 1
        return key, fname, True

    voice, rate = VOICES[lang]
    async with sem:
        for attempt in range(4):
            try:
                await asyncio.sleep(0.2)
                comm = edge_tts.Communicate(text, voice, rate=rate)
                await asyncio.wait_for(comm.save(str(out_path)), timeout=20)
                if out_path.exists() and out_path.stat().st_size > 200:
                    counter["done"] += 1
                    if counter["done"] % 15 == 0:
                        print(f"Progress: {counter['done']}/{counter['total']}", flush=True)
                    return key, fname, True
            except Exception as e:
                if out_path.exists() and out_path.stat().st_size <= 200:
                    out_path.unlink(missing_ok=True)
                if attempt == 3:
                    print(f"[WARN] Failed {key}: {e}", flush=True)
                await asyncio.sleep(1.2 * (attempt + 1))
    return key, fname, False


async def main():
    phrases = json.loads(PHRASES_FILE.read_text(encoding="utf-8"))
    # Dọn các file MP3 dư thừa không nằm trong danh sách mới
    valid_names = {clip_filename(p["lang"], p["key"]) for p in phrases}
    for f in AUDIO_DIR.glob("*.mp3"):
        if f.name not in valid_names:
            f.unlink(missing_ok=True)

    if "--manifest-only" in sys.argv:
        results = []
        for p in phrases:
            fname = clip_filename(p["lang"], p["key"])
            fp = AUDIO_DIR / fname
            results.append((p["key"], fname, fp.exists() and fp.stat().st_size > 200))
    else:
        sem = asyncio.Semaphore(3)
        counter = {"done": 0, "total": len(phrases)}
        results = await asyncio.gather(*(synth_one(sem, p, counter) for p in phrases))

    manifest = {}
    ok_count = 0
    total_bytes = 0
    missing_vi = 0
    missing_en = 0
    for key, fname, ok in results:
        if ok:
            ok_count += 1
            manifest[key] = f"./audio/{fname}"
            total_bytes += (AUDIO_DIR / fname).stat().st_size
        else:
            if key.startswith("vi|"):
                missing_vi += 1
            else:
                missing_en += 1

    js_content = (
        "// Tự động sinh bởi scripts/generate-audio.py (HoaiMyNeural VI + AnaNeural EN)\n"
        f"export const AUDIO_MANIFEST = {json.dumps(manifest, ensure_ascii=False, indent=2)};\n"
    )
    MANIFEST_FILE.write_text(js_content, encoding="utf-8")
    print(f"Manifest synced: {ok_count}/{len(phrases)} clips ({total_bytes / 1024 / 1024:.2f} MB), missing VI={missing_vi}, EN={missing_en}.", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
