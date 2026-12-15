# Pasar Malam Nusantara — Cari 10 Perbedaan

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/AfrizalSek/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/AfrizalSek/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Game cari-perbedaan dua gambar berdampingan bertema Nusantara. Gambar A dan Gambar B terlihat nyaris sama — tugasmu menemukan **10 perbedaan besar** di tiap level: bulan yang berubah jadi sabit, papan warung SATE yang berganti BAKSO, gerbong hijau yang berubah merah, keranjang pemetik teh yang penuh bunga, dan banyak lagi. **Enam level, 60 perbedaan**: pasar malam yang ramai, pelabuhan saat matahari terbenam, pos jalan raya di malam hari, kebun teh pagi, stasiun kereta senja, dan pasar apung pagi.

## Fitur

- **6 level × 10 perbedaan** — Pasar Malam, Pelabuhan Senja, Pos Jalan Raya, Kebun Teh Pagi, Stasiun Kereta Senja, Pasar Apung Pagi — total 60 perbedaan besar berupa pertukaran objek, bentuk, dan warna.
- **Kaca pembesar 2x** — tombol **KACA** (atau tombol `Z`) menyalakan lensa berbingkai emas yang mengikuti sentuhan, mouse, atau bidik keyboard dan memperbesar detail gambar dua kali lipat, tanpa pernah menandai jawaban.
- **Gambar prosedural penuh** — semua adegan digambar dengan Canvas 2D (bianglala, lampion, mercusuar, lokomotif uap, pemetik teh, perahu pasar) tanpa satu pun berkas gambar.
- **Penghitung SISA besar** yang selalu terlihat, plus timer, skor, dan jumlah salah.
- **Cincin hijau bercahaya** menandai perbedaan yang ketemu; **petunjuk** menandai satu perbedaan dengan cincin kuning (−50 poin).
- **Salah ketuk = +5 detik** dan panel bergoyang, jadi ketelitian dibayar mahal.
- **Bintang 1–3 dan peta progres** — layar menang menunjukkan bintang tiap level dari keenam level.
- **Bunyi prosedural** WebAudio: denting saat ketemu, dengung saat meleset, fanfare saat menang.
- **Sentuh, mouse, dan keyboard** — panah menggerakkan bidik, Enter menandai, Tab berganti gambar, `Z` kaca pembesar, `1`–`6` pilih level. Tampilan menyesuaikan portrait dan landscape.

## Cara main

1. Tekan **MULAI** dan pilih level.
2. Bandingkan Gambar A dan Gambar B, lalu ketuk tempat yang berbeda — boleh di gambar mana pun.
3. Perbedaan yang ketemu ditandai cincin hijau dan penghitung **SISA** berkurang.
4. Detail kecil sulit terlihat? Tekan **KACA** (atau `Z`) dan gerakkan lensa 2x di atas gambar.
5. Stuck? Tekan **PETUNJUK** (atau tombol `H`) untuk melihat satu perbedaan selama beberapa detik.
6. Temukan 10/10 untuk menang. Skor berkurang seiring waktu, kesalahan, dan petunjuk — kejar 3 bintang di semua 6 level!

Kontrol keyboard: `←↑↓→` gerak bidik · `Enter`/`Spasi` tandai · `Tab` ganti gambar · `Z` kaca pembesar · `H` petunjuk · `R` ulang · `1`–`6` pilih level · `M` menu.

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
game/index.html        halaman game + gaya (banner, HUD, dua panel, overlay, peta progres)
game/src/levels.js     data 6 level × 10 perbedaan (60 total)
game/src/scenes.js     penggambar prosedural enam adegan
game/src/engine.js     logika murni (ketuk, skor, bintang) — teruji Node
game/src/render.js     perender panel, cincin, bidik keyboard, lensa kaca 2x
game/src/audio.js      bunyi prosedural WebAudio
game/src/main.js       pengendali: masukan, HUD, timer, kaca, mode tangkapan layar
main.ts                staging dossier untuk penilai make.fun
serve.ts               server pratinjau lokal
test.mjs               uji logika
take-shots.mjs         pengambil tangkapan layar 1280×720
screenshots/           4 tangkapan layar resmi (1-cover.jpg adalah sampul)
vendor/makefun-game.ts pustaka dossier resmi make.fun
```

## Catatan desain

Perbedaan sengaja dibuat **besar dan mencolok** — objek berganti bentuk, warna berganti terang, teks papan berubah — agar terbaca sekilas bahkan di ukuran kecil, sesuai cara game ini dinilai. Adegan digambar prosedural dengan objek depan besar (orang, warung, lokomotif, perahu pasar) dan kontras tinggi. Kaca pembesar menggambar ulang adegan pada skala 2x di dalam lensa sehingga detail yang diperbesar selalu jujur sama dengan gambar aslinya. Mode tangkapan layar (`?shot=cover`, `?shot=level4`, `?shot=level6`, `?shot=win`) membekukan timer dan memasang keadaan permainan yang tetap — sampul menampilkan lensa kaca yang sedang bekerja di atas bianglala — sehingga empat tangkapan layar resmi selalu stabil dan jujur menampilkan permainan aslinya.
