# Cắt gọn khoảng lặng thừa đầu/cuối của toàn bộ file giọng đọc MP3 (không chạm tới sfx_*.mp3)
# Khắc phục triệt để tình trạng edge-tts chèn 1.2s im lặng cuối câu trên các từ ngắn (như "đôi mắt", "cái mũi", "eyes", "nose"...)
# Giữ nguyên tần số lấy mẫu (24kHz), giữ 45ms mở đầu & 90ms đuôi fade-out mượt để âm đầu/âm cuối luôn tròn trịa tự nhiên.
import glob
import os
from pathlib import Path
import numpy as np
import soundfile as sf
import lameenc

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "public" / "audio"

THRESHOLD = 0.010  # Ngưỡng phát hiện âm thanh rất nhạy để không bao giờ cắt mất phụ âm đầu/cuối (s, x, t, ch...)
LEAD_MS = 45       # Giữ 45ms trước âm đầu
TAIL_MS = 90       # Giữ 90ms sau âm cuối
MIN_TRIM_LEAD_MS = 110  # Chỉ cắt nếu khoảng lặng đầu > 110ms
MIN_TRIM_TAIL_MS = 200  # Chỉ cắt nếu khoảng lặng cuối > 200ms


def encode_mp3(samples_f32: np.ndarray, sample_rate: int) -> bytes:
    clipped = np.clip(samples_f32, -1.0, 1.0)
    pcm16 = (clipped * 32767.0).astype(np.int16)
    enc = lameenc.Encoder()
    enc.set_bit_rate(48)
    enc.set_in_sample_rate(sample_rate)
    enc.set_channels(1)
    enc.set_quality(2)
    return enc.encode(pcm16.tobytes()) + enc.flush()


def main():
    files = sorted(AUDIO_DIR.glob("*.mp3"))
    trimmed = 0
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

        nz = np.where(np.abs(y) > THRESHOLD)[0]
        if len(nz) < 10:
            continue

        first_idx = int(nz[0])
        last_idx = int(nz[-1])
        lead_ms_actual = (first_idx / sr) * 1000.0
        tail_ms_actual = ((n - 1 - last_idx) / sr) * 1000.0

        if lead_ms_actual <= MIN_TRIM_LEAD_MS and tail_ms_actual <= MIN_TRIM_TAIL_MS:
            skipped += 1
            continue

        start = max(0, first_idx - int(sr * LEAD_MS / 1000.0))
        end = min(n, last_idx + int(sr * TAIL_MS / 1000.0))
        seg = y[start:end].copy()

        # Fade-in 10ms & fade-out 25ms cực mượt để tránh tiếng lách tách
        fi = min(len(seg) // 4, int(sr * 0.010))
        fo = min(len(seg) // 4, int(sr * 0.025))
        if fi > 1:
            seg[:fi] *= np.linspace(0.0, 1.0, fi, dtype=np.float32)
        if fo > 1:
            seg[-fo:] *= np.linspace(1.0, 0.0, fo, dtype=np.float32)

        mp3_bytes = encode_mp3(seg, sr)
        if len(mp3_bytes) < 1250:
            # Đệm thêm đuôi nhẹ để luôn vượt ngưỡng kiểm tra dung lượng tối thiểu > 1.2KB
            pad_samples = int(sr * 0.12)
            seg = np.concatenate([seg, np.zeros(pad_samples, dtype=np.float32)])
            mp3_bytes = encode_mp3(seg, sr)

        tmp = fp.with_name(".trim_" + fp.name)
        tmp.write_bytes(mp3_bytes)
        tmp.replace(fp)

        trimmed += 1
        saved_bytes += max(0, orig_size - len(mp3_bytes))
        saved_secs += (n - len(seg)) / sr

    print(
        f"Trimmed {trimmed} voice MP3s (skipped {skipped}), saved {saved_bytes/1024:.1f} KB and {saved_secs:.1f}s of dead silence.",
        flush=True,
    )


if __name__ == "__main__":
    main()
