# Pasar Malam Nusantara — Cari 7 Perbedaan

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/AfrizalSek/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/AfrizalSek/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Game cari-perbedaan dua gambar berdampingan bertema Nusantara. Gambar A dan Gambar B terlihat nyaris sama — tugasmu menemukan **7 perbedaan besar** di tiap level: bulan yang berubah jadi sabit, papan warung SATE yang berganti BAKSO, kucing yang hilang dari atap, dan banyak lagi. Tiga level, tiga suasana: pasar malam yang ramai, pelabuhan saat matahari terbenam, dan pos jalan raya di malam hari.

## Fitur

- **3 level** — Pasar Malam, Pelabuhan Senja, Pos Jalan Raya — masing-masing dengan 7 perbedaan besar yang mudah terlihat tapi tetap menantang.
- **Gambar prosedural penuh** — semua adegan digambar dengan Canvas 2D (bianglala, lampion, mercusuar, perahu layar, gerobak kuda) tanpa satu pun berkas gambar.
- **Penghitung SISA besar** yang selalu terlihat, plus timer, skor, dan jumlah salah.
- **Cincin hijau bercahaya** menandai perbedaan yang ketemu; **petunjuk** menandai satu perbedaan dengan cincin kuning (−50 poin).
- **Salah ketuk = +5 detik** dan panel bergoyang, jadi ketelitian dibayar mahal.
- **Bintang 1–3** di akhir level berdasarkan waktu, kesalahan, dan petunjuk.
- **Bunyi prosedural** WebAudio: denting saat ketemu, dengung saat meleset, fanfare saat menang.
- **Sentuh, mouse, dan keyboard** — panah menggerakkan bidik, Enter menandai, Tab berganti gambar. Tampilan menyesuaikan portrait dan landscape.

## Cara main

1. Tekan **MULAI** dan pilih level.
2. Bandingkan Gambar A dan Gambar B, lalu ketuk tempat yang berbeda — boleh di gambar mana pun.
3. Perbedaan yang ketemu ditandai cincin hijau dan penghitung **SISA** berkurang.
4. Stuck? Tekan **PETUNJUK** (atau tombol `H`) untuk melihat satu perbedaan selama beberapa detik.
5. Temukan 7/7 untuk menang. Skor berkurang seiring waktu, kesalahan, dan petunjuk — kejar 3 bintang!

Kontrol keyboard: `←↑↓→` gerak bidik · `Enter`/`Spasi` tandai · `Tab` ganti gambar · `H` petunjuk · `R` ulang · `1`/`2`/`3` pilih level · `M` menu.

## Cara menjalankan

Butuh Node 22+ (tanpa dependensi untuk bermain):

```sh
node serve.ts        # pratinjau di http://localhost:8321
node test.mjs        # uji logika permainan
node take-shots.mjs  # ambil ulang 4 tangkapan layar resmi
MAKEFUN_OUTPUT_DIR=/tmp/spot-out node main.ts   # staging dossier penilai
```

Game juga bisa dibuka langsung dari `game/index.html` di peramban — sepenuhnya luring, tanpa jaringan.

## Struktur berkas

```
game/index.html        halaman game + gaya (banner, HUD, dua panel, overlay)
game/src/levels.js     data 3 level × 7 perbedaan
game/src/scenes.js     penggambar prosedural tiga adegan
game/src/engine.js     logika murni (ketuk, skor, bintang) — teruji Node
game/src/render.js     perender panel, cincin, bidik keyboard
game/src/audio.js      bunyi prosedural WebAudio
game/src/main.js       pengendali: masukan, HUD, timer, mode tangkapan layar
main.ts                staging dossier untuk penilai make.fun
serve.ts               server pratinjau lokal
test.mjs               uji logika
take-shots.mjs         pengambil tangkapan layar 1280×720
screenshots/           4 tangkapan layar resmi (1-cover.jpg adalah sampul)
vendor/makefun-game.ts pustaka dossier resmi make.fun
```

## Catatan desain

Perbedaan sengaja dibuat **besar dan mencolok** — objek hilang, warna berganti terang, teks papan berubah — agar terbaca sekilas bahkan di ukuran kecil, sesuai cara game ini dinilai. Adegan digambar prosedural dengan objek depan besar (orang, warung, perahu, gerobak) dan kontras tinggi. Mode tangkapan layar (`?shot=cover`, `?shot=level2`, `?shot=level3`, `?shot=win`) membekukan timer dan memasang keadaan permainan yang tetap, sehingga empat tangkapan layar resmi selalu stabil dan jujur menampilkan permainan aslinya.
