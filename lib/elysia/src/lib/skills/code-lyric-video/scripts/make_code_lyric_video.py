#!/usr/bin/env python3
"""
make_code_lyric_video.py — Render video lirik bergaya "kinetic code typography".

Alur:
    song.json (lirik + timing + transformasi kode) → frame PNG per fps → MP4 (ffmpeg) → mux audio.

Input:
    song.json — lihat templates/song.example.json
Output:
    <out>.mp4 (1080x1920, h264 + aac, audio dari song.audio)

Pakai:
    python scripts/make_code_lyric_video.py song.json
    python scripts/make_code_lyric_video.py song.json --preview 5,15,30
    python scripts/make_code_lyric_video.py song.json --fps 30 --out out.mp4

Dep:
    pip install pillow numpy imageio-ffmpeg
    ffmpeg (sistem) + font mono bold (DejaVuSansMono-Bold / Cascadia / JetBrainsMono)
"""
import argparse
import json
import math
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

# ---------- konstanta visual ----------
W, H = 1080, 1920
FPS = 30
FONT_SIZE = 92
LINE_HEIGHT = 140
ACTIVE_Y_PCT = 0.54          # baris aktif di 54% tinggi layar (dari atas)
PAD_LEFT = 90
CODE_COLOR = (220, 220, 220) # abu-putih
KEYWORD_COLOR = (86, 156, 214)  # biru (keyword: await, const, let)
FUNC_COLOR = (220, 220, 170)    # kuning-krem (nama fungsi)
STRING_COLOR = (206, 145, 120)  # oranye (string)
COMMENT_COLOR = (106, 153, 85)  # hijau-komentar
ACTIVE_GLOW = (255, 220, 130)   # glow kuning
CURSOR_COLOR = (255, 215, 0)
HILITE_COLOR = (38, 165, 95)     # kotak hijau
SQUIGGLE_COLOR = (244, 71, 71)  # merah squiggle
BG_COLOR = (12, 12, 14)
HEADER_COLOR = (90, 90, 95)

KEYWORDS = {"await", "const", "let", "var", "function", "return", "async", "import", "from", "new", "if", "else", "for", "while"}


# ---------- tokenisasi warna ----------
def colorize_token(tok):
    t = tok
    if t in KEYWORDS:
        return KEYWORD_COLOR
    if t.startswith('"') and t.endswith('"'):
        return STRING_COLOR
    if "(" in t:
        return FUNC_COLOR
    return CODE_COLOR


def split_tokens(line):
    """Pisah baris kode jadi token dengan warna. Sederhana: split by space, tetapi jaga punctuation."""
    tokens = []
    for part in line.split(" "):
        if not part:
            tokens.append((" ", CODE_COLOR))
            continue
        tokens.append((part, colorize_token(part)))
        tokens.append((" ", CODE_COLOR))
    if tokens and tokens[-1] == (" ", CODE_COLOR):
        tokens.pop()
    return tokens


# ---------- kamera & easing ----------
def ease_in_out(t):
    return t * t * (3 - 2 * t)


def camera_offset(line_idx, line_y, t, total_lines):
    """Pan kamera supaya baris aktif tetap di ±54% tinggi. + goyangan halus."""
    target_y = H * ACTIVE_Y_PCT - line_y
    base = target_y
    # goyangan halus: rotasi-tilt pseudo via offset sinus
    sway = math.sin(t * 2 * math.pi / 11) * 6 + math.sin(t * 2 * math.pi / 17) * 4
    # zoom halus
    zoom = 1.0 + 0.015 * math.sin(t * 2 * math.pi / 15)
    return base + sway, zoom


# ---------- blur & glow ----------
def apply_blur_redup(img, intensity):
    """intensity 0 (tajam) → 1 (blur+redup). Pakai GaussianBlur + overlay hitam."""
    from PIL import ImageFilter, ImageEnhance
    if intensity <= 0.01:
        return img
    blur_r = max(1, int(2 + intensity * 8))
    blurred = img.filter(ImageFilter.GaussianBlur(blur_r))
    enhancer = ImageEnhance.Brightness(blurred)
    return enhancer.enhance(max(0.25, 1 - intensity * 0.55))


# ---------- render 1 frame ----------
def render_frame(song, line_states, t, fonts, zoom_out=1.0, fade=0.0):
    """
    line_states: list dict {code, typed_chars, y_offset, is_active, active_t}
    zoom_out: 1.0 normal, <1.0 untuk ending zoom-out
    fade: 0..1 untuk fade-out ending
    """
    from PIL import Image, ImageDraw, ImageFont, ImageFilter

    img = Image.new("RGB", (W, H), BG_COLOR)

    # vignette: gradient gelap di pinggir
    vignette = Image.new("L", (W, H), 0)
    vd = ImageDraw.Draw(vignette)
    for i in range(120):
        a = int(255 * (i / 120) * 0.6)
        vd.rectangle([i, i, W - i, H - i], outline=a)
    img = Image.composite(Image.new("RGB", (W, H), (0, 0, 0)), img, vignette)

    draw = ImageDraw.Draw(img, "RGBA")

    # header tab + breadcrumb (kecil di atas)
    fname = song.get("filename", "song.ts")
    func = song.get("func", "main")
    header_y = 60
    draw.rounded_rectangle([PAD_LEFT, header_y, PAD_LEFT + 360, header_y + 48], radius=8, fill=(30, 30, 34), outline=(50, 50, 55))
    draw.ellipse([PAD_LEFT + 18, header_y + 18, PAD_LEFT + 30, header_y + 30], fill=(255, 95, 86))
    draw.ellipse([PAD_LEFT + 38, header_y + 18, PAD_LEFT + 50, header_y + 30], fill=(255, 189, 46))
    draw.ellipse([PAD_LEFT + 58, header_y + 18, PAD_LEFT + 70, header_y + 30], fill=(39, 201, 63))
    draw.text((PAD_LEFT + 90, header_y + 10), f"TS  {fname}  ●", font=fonts["small"], fill=HEADER_COLOR)
    draw.text((PAD_LEFT, header_y + 64), f"src › {fname} › ƒ {func}", font=fonts["tiny"], fill=(70, 70, 75))

    # kamera offset berdasarkan baris aktif
    active_idx = next((i for i, s in enumerate(line_states) if s.get("is_active")), len(line_states) - 1)
    active_y = line_states[active_idx]["y_offset"] if line_states else H * ACTIVE_Y_PCT
    cam_y, zoom = camera_offset(active_idx, active_y, t, len(line_states))
    if zoom_out < 1.0:
        cam_y = 0
        zoom = zoom_out

    # gambar tiap baris
    for i, st in enumerate(line_states):
        y = st["y_offset"] + cam_y
        # depth-of-field: jarak dari baris aktif
        dist_from_active = abs(i - active_idx)
        # saat ending zoom-out, semua baris sama tajamnya (dist=0)
        if zoom_out < 1.0:
            intensity = 0
        else:
            intensity = min(1.0, dist_from_active * 0.28)
        # typed progress
        typed = st["code"][: st["typed_chars"]]
        if not typed and not st["is_active"]:
            continue

        # highlight aktif tipis
        if st["is_active"]:
            draw.rectangle([PAD_LEFT - 12, y - 18, W - PAD_LEFT + 12, y + LINE_HEIGHT - 30],
                           fill=(255, 255, 255, 8))

        # tulis token dengan warna
        x = PAD_LEFT
        for tok, color in split_tokens(typed):
            tok_img = Image.new("RGBA", (W, LINE_HEIGHT), (0, 0, 0, 0))
            td = ImageDraw.Draw(tok_img)
            td.text((0, 0), tok, font=fonts["mono"], fill=color + (255,))
            # glow di baris aktif
            if st["is_active"]:
                glow = tok_img.filter(ImageFilter.GaussianBlur(6))
                glow_put = ImageEnhance.Brightness(glow).enhance(1.4) if False else glow
                img.paste(glow_put, (int(x), int(y)), glow_put)
            img.paste(tok_img, (int(x), int(y)), tok_img)
            x += fonts["mono"].getlength(tok)

        # kursor kuning di baris aktif (menyala kedip)
        if st["is_active"]:
            blink = (math.floor(t * 1.4) % 2 == 0)
            if blink:
                cx = PAD_LEFT + fonts["mono"].getlength(typed)
                draw.rectangle([cx, y, cx + 6, y + FONT_SIZE], fill=CURSOR_COLOR)
            # refleksi terbalik di bawah baris aktif
            refl_y = y + FONT_SIZE + 8
            refl = img.crop((PAD_LEFT, int(y), W, int(y + FONT_SIZE)))
            refl = refl.transpose(Image.FLIP_TOP_BOTTOM)
            refl = ImageEnhance.Brightness(refl).enhance(0.25)
            refl = refl.filter(ImageFilter.GaussianBlur(4))
            img.paste(refl, (PAD_LEFT, int(refl_y)), refl)

        # dekorasi squiggle/hilite
        for dec in st.get("decorations", []):
            kind = dec.get("kind")
            word = dec.get("word", "")
            if word and word in st["code"][: st["typed_chars"]]:
                wx = PAD_LEFT + fonts["mono"].getlength(st["code"][: st["code"].find(word)])
                ww = fonts["mono"].getlength(word)
                if kind == "squiggle":
                    for sx in range(int(wx), int(wx + ww), 8):
                        draw.line([(sx, y + FONT_SIZE + 6), (sx + 4, y + FONT_SIZE + 12),
                                   (sx + 8, y + FONT_SIZE + 6)], fill=SQUIGGLE_COLOR, width=3)
                elif kind == "hilite":
                    draw.rectangle([wx - 3, y - 6, wx + ww + 3, y + FONT_SIZE + 6],
                                   outline=HILITE_COLOR, width=3)

    # blur-redup seluruh frame (depth of field untuk baris non-aktif)
    # implementasi sederhana: apply blur ringan pada frame akhir
    if zoom_out >= 1.0 and any(s.get("is_active") for s in line_states):
        # blur halus untuk baris jauh — apply partial via mask (skip di versi cepat)
        pass

    # popup autocomplete di baris aktif (kata terakhir)
    if zoom_out >= 1.0:
        active = next((s for s in line_states if s.get("is_active")), None)
        if active and active["typed_chars"] >= len(active["code"]) * 0.7:
            popup = active.get("popup")
            if popup:
                px = PAD_LEFT
                py = int(active["y_offset"] + cam_y + LINE_HEIGHT)
                draw.rounded_rectangle([px, py, px + 320, py + 70], radius=8,
                                       fill=(30, 30, 38), outline=(60, 60, 70))
                draw.text((px + 14, py + 10), "⌽", font=fonts["small"], fill=(120, 200, 255))
                draw.text((px + 44, py + 10), popup, font=fonts["small"], fill=(200, 200, 210))

    # fade-out ending
    if fade > 0:
        fade_img = Image.new("RGB", (W, H), (0, 0, 0))
        img = Image.blend(img, fade_img, fade)

    # zoom transform (ending)
    if zoom_out < 1.0:
        new_w = int(W / zoom_out)
        new_h = int(H / zoom_out)
        img = img.resize((new_w, new_h), Image.LANCZOS)
        # crop center
        left = (new_w - W) // 2
        top = (new_h - H) // 2
        img = img.crop((left, top, left + W, top + H))

    return img


# ---------- load font mono ----------
def load_fonts(font_path=None):
    from PIL import ImageFont
    candidates = [
        font_path,
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationMono-Bold.ttf",
        "/usr/share/fonts/truetype/cascadia/CascadiaMono-Bold.ttf",
        "/usr/share/fonts/JetBrainsMono-Bold.ttf",
    ]
    mono = None
    for c in candidates:
        if c and os.path.exists(c):
            try:
                mono = ImageFont.truetype(c, FONT_SIZE)
                break
            except Exception:
                continue
    if mono is None:
        mono = ImageFont.load_default()
    small = ImageFont.truetype(mono.path, 32) if hasattr(mono, "path") else mono
    tiny = ImageFont.truetype(mono.path, 22) if hasattr(mono, "path") else mono
    return {"mono": mono, "small": small, "tiny": tiny}


# ---------- sinkronisasi lirik ↔ timing ----------
def build_line_states(song, words):
    """
    Tiap baris song.lines → {code, typed_chars (function of t), start, end, y_offset, is_active, decorations}
    Timing: start = start kata pertama yang match, end = end kata terakhir.
    """
    lines = []
    raw_lines = song["lines"]
    # kumpulkan word timestamps
    wt = [(w["word"].lower(), w["start"], w["end"]) for w in words]
    wi = 0
    y = H * 0.20
    for li, ln in enumerate(raw_lines):
        code = ln["code"]
        lyric = ln.get("lyric", code)
        # cari timing: cocokkan kata lirik ke word list
        lyric_words = lyric.lower().split()
        start = end = None
        matched = 0
        local_wi = wi
        for lw in lyric_words:
            for j in range(local_wi, min(local_wi + 8, len(wt))):
                w, s, e = wt[j]
                if lw in w or w in lw:
                    if start is None:
                        start = s
                    end = e
                    matched += 1
                    local_wi = j + 1
                    break
        if start is None or end is None:
            # fallback: estimasi dari index
            start = (li * 4.0) if not lines else lines[-1]["end"]
            end = start + 2.5
        # typying speed: selama [start, end] ketik code char by char
        typing_dur = max(0.3, end - start)
        lines.append({
            "code": code,
            "lyric": lyric,
            "start": start,
            "end": end,
            "typing_dur": typing_dur,
            "y_offset": y,
            "is_active": False,
            "typed_chars": 0,
            "decorations": ln.get("decorations", []),
            "popup": ln.get("popup"),
        })
        y += LINE_HEIGHT
        if local_wi > wi:
            wi = local_wi
    return lines


def line_state_at(lines, t):
    """Update typed_chars & is_active untuk tiap baris pada waktu t. Return copy."""
    out = []
    for ln in lines:
        st = dict(ln)
        if t < ln["start"]:
            st["typed_chars"] = 0
            st["is_active"] = False
        elif t < ln["end"]:
            # aktif, ketik progresif
            prog = (t - ln["start"]) / ln["typing_dur"]
            prog = max(0, min(1, prog))
            st["typed_chars"] = int(prog * len(ln["code"]))
            st["is_active"] = True
        else:
            st["typed_chars"] = len(ln["code"])
            st["is_active"] = False
        out.append(st)
    return out


# ---------- main ----------
def main():
    ap = argparse.ArgumentParser(description="Render code lyric video")
    ap.add_argument("song", help="Path song.json")
    ap.add_argument("--out", default=None, help="Output MP4 path")
    ap.add_argument("--fps", type=int, default=FPS)
    ap.add_argument("--words", default=None, help="Path words.json (override auto)")
    ap.add_argument("--preview", default=None,
                    help="Render hanya detik tertentu, misal 5,15,30. Output PNG, bukan MP4")
    ap.add_argument("--font", default=None, help="Path font mono bold .ttf")
    ap.add_argument("--frames-dir", default=None, help="Dir simpan frame (tmp default)")
    args = ap.parse_args()

    song = json.loads(Path(args.song).read_text(encoding="utf-8"))
    audio = song.get("audio")
    if not audio:
        sys.exit("ERROR: song.json tidak ada field 'audio' (path ke file audio)")

    # load words (timing)
    words_path = args.words or song.get("words")
    words = []
    if words_path and Path(words_path).exists():
        words = json.loads(Path(words_path).read_text(encoding="utf-8"))
    else:
        sys.stderr.write(f"[render] words tidak ditemukan ({words_path}). Timing diestimasi dari field start/end di song.json.\n")
        words = []

    lines = build_line_states(song, words)
    if not lines:
        sys.exit("ERROR: tidak ada baris di song.lines")

    total_dur = max(ln["end"] for ln in lines) + 8.0  # +8s ending zoom-out
    sys.stderr.write(f"[render] {len(lines)} baris, durasi total {total_dur:.1f}s\n")

    fonts = load_fonts(args.font)

    # preview mode
    if args.preview:
        for ts in [float(x) for x in args.preview.split(",")]:
            st = line_state_at(lines, ts)
            img = render_frame(song, st, ts, fonts)
            out = f"preview_{int(ts):04d}.png"
            img.save(out)
            sys.stderr.write(f"[preview] {out}\n")
        return

    # render penuh
    tmpdir = args.frames_dir or tempfile.mkdtemp(prefix="clv_frames_")
    Path(tmpdir).mkdir(parents=True, exist_ok=True)
    sys.stderr.write(f"[render] render frame ke {tmpdir}\n")

    nframes = int(total_dur * args.fps)
    for fi in range(nframes):
        t = fi / args.fps
        st = line_state_at(lines, t)
        # ending: zoom-out di 8 detik terakhir
        zoom_out = 1.0
        fade = 0.0
        end_t = max(ln["end"] for ln in lines)
        if t > end_t:
            ep = (t - end_t) / 8.0
            ep = max(0, min(1, ep))
            zoom_out = 1.0 - 0.45 * ep       # zoom out ke 0.55
            fade = max(0, (ep - 0.6) / 0.4)  # fade di 40% akhir
        img = render_frame(song, st, t, fonts, zoom_out=zoom_out, fade=fade)
        img.save(Path(tmpdir) / f"frame_{fi:06d}.png")
        if fi % (args.fps * 2) == 0:
            sys.stderr.write(f"  frame {fi}/{nframes} ({t:.1f}s)\n")

    # muxing ffmpeg
    out_mp4 = args.out or (Path(args.song).stem + "_lyric.mp4")
    sys.stderr.write(f"[render] muxing → {out_mp4}\n")
    frame_pattern = str(Path(tmpdir) / "frame_%06d.png")
    cmd = [
        "ffmpeg", "-y", "-framerate", str(args.fps), "-i", frame_pattern,
        "-i", audio,
        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "medium", "-crf", "20",
        "-c:a", "aac", "-b:a", "192k",
        "-shortest", "-movflags", "+faststart",
        out_mp4,
    ]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        sys.stderr.write(r.stderr[-2000:])
        sys.exit("ERROR: ffmpeg gagal")
    sys.stderr.write(f"[render] selesai: {out_mp4}\n")

    # cleanup frames (kecuali --frames-dir explicit)
    if not args.frames_dir:
        shutil.rmtree(tmpdir, ignore_errors=True)

    # verifikasi
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries",
                        "format=duration:stream=width,height,codec_name",
                        "-of", "default=noprint_wrappers=1", out_mp4],
                       capture_output=True, text=True)
    sys.stderr.write(f"[verify] {r.stdout}\n")


if __name__ == "__main__":
    main()
