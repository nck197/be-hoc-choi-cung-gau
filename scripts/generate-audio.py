# Sinh gói giọng đọc chất lượng cao MP3 chậm rãi, rõ từng chữ cho trẻ nhỏ
# - Tiếng Việt: vi-VN-HoaiMyNeural (rate -16%)
# - Tiếng Anh: en-US-AnaNeural (rate -14%)
# Dùng tốc độ gọi ôn hòa (concurrency=3 + delay) để đạt 100% không bị rate-limit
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

# Giọng tự nhiên, ấm áp, KHÔNG chỉnh méo cao độ (+0Hz) và KHÔNG kéo giãn tốc độ gây gượng ép
VOICES = {
    "vi": ("vi-VN-HoaiMyNeural", "-5%", "+0Hz"),
    "en": ("en-US-AnaNeural", "-6%", "+0Hz"),
}
EXPRESSIVE_VOICES = {
    "vi": ("vi-VN-HoaiMyNeural", "-5%", "+0Hz"),
    "en": ("en-US-AnaNeural", "-6%", "+0Hz"),
}

AUDIO_DIR.mkdir(parents=True, exist_ok=True)


def clip_filename(lang: str, key: str) -> str:
    h = hashlib.sha1(key.encode("utf-8")).hexdigest()[:10]
    return f"{lang}_{h}.mp3"


async def synth_one(sem: asyncio.Semaphore, item: dict, counter: dict, force: bool) -> tuple[str, str, bool]:
    lang = item["lang"]
    text = item["text"]
    key = item["key"]
    fname = clip_filename(lang, key)
    out_path = AUDIO_DIR / fname

    if not force and out_path.exists() and out_path.stat().st_size > 1200:
        counter["done"] += 1
        return key, fname, True

    voice, rate, pitch = (EXPRESSIVE_VOICES if item.get("expressive") else VOICES)[lang]
    tmp_path = AUDIO_DIR / f".tmp_{fname}"
    async with sem:
        for attempt in range(6):
            try:
                await asyncio.sleep(0.65)
                comm = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch)
                await asyncio.wait_for(comm.save(str(tmp_path)), timeout=25)
                if tmp_path.exists() and tmp_path.stat().st_size > 1200:
                    tmp_path.replace(out_path)
                    counter["done"] += 1
                    if counter["done"] % 15 == 0 or counter["done"] == counter["total"]:
                        print(f"Progress: {counter['done']}/{counter['total']}", flush=True)
                    return key, fname, True
                else:
                    tmp_path.unlink(missing_ok=True)
            except Exception as e:
                tmp_path.unlink(missing_ok=True)
                if attempt == 5:
                    print(f"[WARN] Failed {key}: {e}", flush=True)
                await asyncio.sleep(3.0 * (attempt + 1))
    return key, fname, out_path.exists() and out_path.stat().st_size > 1200


async def main():
    phrases = json.loads(PHRASES_FILE.read_text(encoding="utf-8"))
    force = "--force" in sys.argv
    manifest_only = "--manifest-only" in sys.argv
    scope = "all"
    for arg in sys.argv[1:]:
        if arg.startswith("--scope="):
            scope = arg.split("=", 1)[1]

    valid_names = {clip_filename(p["lang"], p["key"]) for p in phrases}
    for f in AUDIO_DIR.glob("*.mp3"):
        if f.name.startswith("sfx_"):
            continue
        if f.name not in valid_names or f.stat().st_size <= 1200:
            f.unlink(missing_ok=True)

    if manifest_only:
        results = []
        for p in phrases:
            fname = clip_filename(p["lang"], p["key"])
            fp = AUDIO_DIR / fname
            results.append((p["key"], fname, fp.exists() and fp.stat().st_size > 1200))
    else:
        targets = phrases
        if scope == "animals":
            targets = [p for p in phrases if p.get("expressive")]
        elif scope == "vi":
            targets = [p for p in phrases if p["lang"] == "vi"]

        sem = asyncio.Semaphore(2)
        counter = {"done": 0, "total": len(targets)}
        await asyncio.gather(*(synth_one(sem, p, counter, force) for p in targets))

        results = []
        for p in phrases:
            fname = clip_filename(p["lang"], p["key"])
            fp = AUDIO_DIR / fname
            results.append((p["key"], fname, fp.exists() and fp.stat().st_size > 1200))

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
        "// Tự động sinh bởi scripts/generate-audio.py (giọng tự nhiên -5% VI / -6% EN, 0Hz pitch)\n"
        f"export const AUDIO_MANIFEST = {json.dumps(manifest, ensure_ascii=False, indent=2)};\n"
    )
    MANIFEST_FILE.write_text(js_content, encoding="utf-8")
    print(f"Done: {ok_count}/{len(phrases)} clips ({total_bytes / 1024 / 1024:.2f} MB), missing VI={missing_vi}, EN={missing_en}.", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
