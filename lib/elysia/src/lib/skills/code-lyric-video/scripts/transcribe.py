#!/usr/bin/env python3
"""
transcribe.py — Transkripsi audio ke word-level timestamps pakai faster-whisper.
Output JSON list of {word, start, end} ke stdout.

Pakai:
    python scripts/transcribe.py audio.mp3 --lang id > words.json
    python scripts/transcribe.py audio.mp3 --lang en --model small > words.json

Dep:
    pip install faster-whisper "av>=12,<14"
"""
import argparse
import json
import sys


def main():
    ap = argparse.ArgumentParser(description="Whisper word-level transcription → JSON ke stdout")
    ap.add_argument("audio", help="Path file audio (mp3/wav/m4a/flac)")
    ap.add_argument("--lang", default="id", help="Kode bahasa (id/en/ja/...). Default: id")
    ap.add_argument("--model", default="small",
                    help="Model Whisper: tiny/base/small/medium/large-v3. Default: small")
    ap.add_argument("--device", default=None, help="cpu/cuda. Auto-detect kalau kosong")
    ap.add_argument("--compute-type", default=None,
                    help="int8/int8_fp16/float16/float32. Default: int8 di CPU, float16 di GPU")
    args = ap.parse_args()

    try:
        from faster_whisper import WhisperModel
    except ImportError:
        sys.stderr.write("ERROR: faster-whisper belum terinstall. Jalankan:\n")
        sys.stderr.write("  pip install faster-whisper 'av>=12,<14'\n")
        sys.exit(1)

    device = args.device or ("cuda" if _has_cuda() else "cpu")
    compute_type = args.compute_type or ("float16" if device == "cuda" else "int8")

    sys.stderr.write(f"[transcribe] model={args.model} lang={args.lang} device={device} compute={compute_type}\n")
    model = WhisperModel(args.model, device=device, compute_type=compute_type)

    segments, info = model.transcribe(
        args.audio,
        language=args.lang,
        word_timestamps=True,
        vad_filter=True,
        beam_size=5,
    )

    sys.stderr.write(f"[transcribe] durasi audio: {info.duration:.2f}s, language={info.language} (p={info.language_probability:.2f})\n")

    words = []
    for seg in segments:
        if not seg.words:
            continue
        for w in seg.words:
            words.append({
                "word": w.word.strip(),
                "start": round(w.start, 3),
                "end": round(w.end, 3),
                "prob": round(w.probability, 3),
            })

    json.dump(words, sys.stdout, ensure_ascii=False, indent=2)
    sys.stdout.write("\n")
    sys.stderr.write(f"[transcribe] {len(words)} kata ditulis ke stdout\n")


def _has_cuda():
    try:
        import torch
        return torch.cuda.is_available()
    except Exception:
        return False


if __name__ == "__main__":
    main()
