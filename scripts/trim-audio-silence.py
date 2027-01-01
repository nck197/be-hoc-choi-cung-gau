# Cắt gọn khoảng lặng thừa đầu/cuối & cân bằng âm lượng đồng đều cho toàn bộ file giọng đọc MP3 (không chạm sfx_*.mp3)
# - Khắc phục khoảng lặng thừa 1.2s cuối câu trên từ ngắn (Đôi mắt, Cái mũi, chữ cái, số...)
# - Nâng nhẹ âm lượng cho các chữ cái bị quá nhỏ (vd: chữ O peak 0.20, chữ E peak 0.27) để mọi chữ đều vang rõ trên loa máy tính bảng
from pathlib import Path
import numpy as np
import soundfile as sf
import lameenc

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "public" / "audio"

THRESHOLD = 0.010
LEAD_MS = 45
TAIL_MS = 90
MIN_TRIM_LEAD_MS = 110
MIN_TRIM_TAIL_MS = 200
TARGET_PEAK = 0.70
MIN_PEAK_TO_BOOST = 0.52
MAX_GAIN = 2.6


def encode_mp3(samples_f32: np.ndarray, sample_rate: int) -> bytes:
    clipped = np.clip(samples_f32, -0.98, 0.98)
    pcm16 = (clipped * 32767.0).astype(np.int16)
    enc = lameenc.Encoder()
    enc.set_bit_rate(48)
    enc.set_in_sample_rate(sample_rate)
    enc.set_channels(1)
    enc.set_quality(2)
    return enc.encode(pcm16.tobytes()) + enc.flush()


def main():
    files = sorted(AUDIO_DIR.glob("*.mp3"))
    processed = 0
    boosted = 0
    skipped = 0
    saved_bytes = 0
    saved_secs = 0.0

    for fp in files:
        if fp.name.startswith("sfx_"):
            skipped += 1
            continue

        orig_size = fp.stat().st_size
        y, sr = sf.read(str(fp), dtype="float32")
        if y.ndim > 1:
            y = y.mean(axis=1)
        n = len(y)
        if n == 0:
            continue

        peak = float(np.max(np.abs(y)))
        if peak < 0.005:
            continue

        nz = np.where(np.abs(y) > THRESHOLD)[0]
        if len(nz) < 10:
            nz = np.where(np.abs(y) > peak * 0.08)[0]
        if len(nz) < 10:
            continue

        first_idx = int(nz[0])
        last_idx = int(nz[-1])
        lead_ms_actual = (first_idx / sr) * 1000.0
        tail_ms_actual = ((n - 1 - last_idx) / sr) * 1000.0

        needs_trim = lead_ms_actual > MIN_TRIM_LEAD_MS or tail_ms_actual > MIN_TRIM_TAIL_MS
        needs_boost = peak < MIN_PEAK_TO_BOOST

        if not needs_trim and not needs_boost:
            skipped += 1
            continue

        if needs_trim:
            start = max(0, first_idx - int(sr * LEAD_MS / 1000.0))
            end = min(n, last_idx + int(sr * TAIL_MS / 1000.0))
            seg = y[start:end].copy()
        else:
            seg = y.copy()

        if needs_boost:
            gain = min(MAX_GAIN, TARGET_PEAK / max(peak, 0.01))
            seg = seg * gain
            boosted += 1

        fi = min(len(seg) // 4, int(sr * 0.010))
        fo = min(len(seg) // 4, int(sr * 0.025))
        if fi > 1:
            seg[:fi] *= np.linspace(0.0, 1.0, fi, dtype=np.float32)
        if fo > 1:
            seg[-fo:] *= np.linspace(1.0, 0.0, fo, dtype=np.float32)

        mp3_bytes = encode_mp3(seg, sr)
        if len(mp3_bytes) < 1250:
            pad_samples = int(sr * 0.12)
            seg = np.concatenate([seg, np.zeros(pad_samples, dtype=np.float32)])
            mp3_bytes = encode_mp3(seg, sr)

        tmp = fp.with_name(".trim_" + fp.name)
        tmp.write_bytes(mp3_bytes)
        tmp.replace(fp)

        processed += 1
        saved_bytes += max(0, orig_size - len(mp3_bytes))
        saved_secs += max(0.0, (n - len(seg)) / sr)

    print(
        f"Processed {processed} voice MP3s (boosted {boosted} quiet clips, skipped {skipped}), saved {saved_bytes/1024:.1f} KB and {saved_secs:.1f}s of dead silence.",
        flush=True,
    )


if __name__ == "__main__":
    main()
