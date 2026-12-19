---
name: code-lyric-video
description: Membuat video lirik vertikal (TikTok/Reels 1080x1920) bergaya "kinetic code typography" — lirik ditulis sebagai baris kode berwarna di editor VS Code gelap, diketik karakter per karakter tersinkron dengan vokal lagu, kamera close-up mengikuti baris aktif, depth-of-field, glow, squiggle error, highlight box, popup autocomplete, refleksi, dan zoom-out ending. Gunakan saat user minta "video lirik gaya coding/ngoding", "lirik di VS Code", "kinetic typography code", atau memberi referensi TikTok tipografi kode.
---

# Code Lyric Video

Pipeline lengkap: **audio + lirik → timing otomatis (Whisper) → render frame (Pillow) → MP4 (ffmpeg)**.

## Kapan dipakai
- User memberi audio (file / link Drive / TikTok) + teks lirik dan ingin video lirik bergaya editor kode.
- User memberi referensi TikTok tipografi kode (@riandotnet, @mitsugo07, @clawd_motion, dsb).

## Alur kerja (ikuti berurutan)

1. **Siapkan audio** → simpan sebagai `audio.mp3` (gdown untuk Google Drive, curl + parsing `__UNIVERSAL_DATA_FOR_REHYDRATION__` untuk TikTok). Potong ke durasi yang diinginkan dengan ffmpeg bila perlu (ideal 30–60 detik).
2. **Install dependensi** (sekali):
   ```bash
   pip install pillow numpy imageio-ffmpeg faster-whisper "av>=12,<14"
   ```
   > `av` harus < 14, versi 19 error `metadata_errors` dengan faster-whisper.
3. **Dapatkan timing lirik**:
   ```bash
   python scripts/transcribe.py audio.mp3 --lang id > words.json
   ```
   Lalu cocokkan setiap baris lirik user dengan kata-kata di `words.json` untuk mendapat `[start, end]` per baris. Jika transkripsi meleset, perkirakan manual dari segmen terdekat — yang penting **akhir pengetikan = akhir frasa dinyanyikan**.
4. **Tulis config** `song.json` (lihat `templates/song.example.json`). Tiap lirik diubah jadi **satu baris kode pendek** yang terbaca sebagai bahasa pemrograman, contoh:
   - "Masih saja ku teringat" → `masih.saja(ku_teringat);`
   - "Kau 'kan menungguku" → `await kau.kan(menungguku);`
   Aturan: gunakan `obj.method(arg)`, `await`, string `"..."` untuk frasa panjang, snake_case untuk argumen. Jaga ≤ 32 karakter per baris supaya tetap besar di layar.
5. **Render**:
   ```bash
   python scripts/make_code_lyric_video.py song.json
   ```
   Uji dulu dengan `--preview 5,15,30` (hanya render beberapa detik sebagai PNG) → cek frame → baru render penuh.
6. **Verifikasi** dengan ffmpeg (`Duration`, 1080x1920, h264+aac), ekstrak 2–3 frame, lalu serahkan MP4.

## Gaya visual yang WAJIB (sesuai referensi)
- Background hitam pekat + vignette, **tanpa** kotak jendela editor; teks besar (font mono bold ~92 px).
- Kamera mengikuti baris aktif (baris aktif selalu ±54 % tinggi layar), pan ke kanan saat baris panjang, goyangan rotasi/tilt/zoom halus (periode 7–23 detik).
- Depth of field: baris lama makin blur & redup; baris aktif tajam + glow.
- Highlight baris aktif tipis, kursor kuning menyala, refleksi terbalik hanya di bawah baris aktif.
- Dekorasi opsional per kata: `squiggle` (merah, untuk kata sedih/salah), `hilite` (kotak hijau, untuk kata penting), `popup` (autocomplete saat mengetik kata terakhir).
- Header kecil: tab `TS nama.ts ●`, breadcrumb `src › nama.ts › ƒ fungsi`.
- Ending: setelah pengetikan selesai, zoom-out perlahan (±8 detik) memperlihatkan seluruh kode, kursor berkedip, fade-out.

## Hal yang harus dihindari
- Jangan menyalin audio/lirik berhak cipta kecuali disediakan user sendiri.
- Jangan render penuh sebelum cek preview — render 60 detik memakan ±20 menit CPU.
- Jangan gunakan font proporsional; posisi kursor dihitung dari lebar font mono.
