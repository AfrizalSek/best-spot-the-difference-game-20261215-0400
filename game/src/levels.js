// Data enam level PASAR MALAM NUSANTARA (v3).
// Ruang koordinat tiap panel: 640 x 480. Setiap level punya 10 perbedaan besar
// berupa swap objek/bentuk/warna yang terbaca di thumbnail: total 60 perbedaan.
// Field perbedaan: x, y = pusat; r = jari-jari area ketuk; label = nama ramah pemain.

export const PANEL_WIDTH = 640;
export const PANEL_HEIGHT = 480;
export const DIFFERENCES_PER_LEVEL = 10;

export const LEVELS = [
  {
    id: 'pasar-malam',
    name: 'Pasar Malam',
    scene: 'pasarMalam',
    differences: [
      { x: 560, y: 70, r: 54, label: 'Bulan' },
      { x: 150, y: 90, r: 50, label: 'Kabin bianglala' },
      { x: 430, y: 112, r: 52, label: 'Lampion besar' },
      { x: 330, y: 172, r: 52, label: 'Balon dan layangan' },
      { x: 475, y: 300, r: 50, label: 'Kucing dan burung hantu' },
      { x: 152, y: 380, r: 55, label: 'Papan warung' },
      { x: 320, y: 430, r: 55, label: 'Payung gerobak' },
      { x: 48, y: 442, r: 52, label: 'Gerobak es dan jagung' },
      { x: 565, y: 435, r: 52, label: 'Sepeda dan becak' },
      { x: 322, y: 66, r: 50, label: 'Lampion bintang' },
    ],
  },
  {
    id: 'pelabuhan-senja',
    name: 'Pelabuhan Senja',
    scene: 'pelabuhanSenja',
    differences: [
      { x: 320, y: 150, r: 56, label: 'Matahari' },
      { x: 90, y: 134, r: 52, label: 'Lampu mercusuar' },
      { x: 305, y: 290, r: 55, label: 'Layar perahu' },
      { x: 485, y: 92, r: 52, label: 'Pelikan' },
      { x: 560, y: 250, r: 50, label: 'Bendera dermaga' },
      { x: 150, y: 390, r: 55, label: 'Papan ikan' },
      { x: 475, y: 402, r: 50, label: 'Jangkar dan tali' },
      { x: 205, y: 55, r: 50, label: 'Layangan ikan dan balon' },
      { x: 150, y: 275, r: 50, label: 'Perahu dayung dan pelampung' },
      { x: 365, y: 442, r: 52, label: 'Lumba-lumba dan penyu' },
    ],
  },
  {
    id: 'pos-jalan-raya',
    name: 'Pos Jalan Raya',
    scene: 'posJalanRaya',
    differences: [
      { x: 520, y: 70, r: 54, label: 'Bintang dan planet' },
      { x: 160, y: 260, r: 52, label: 'Jendela pos' },
      { x: 350, y: 225, r: 55, label: 'Papan penunjuk' },
      { x: 425, y: 310, r: 52, label: 'Karung surat' },
      { x: 250, y: 152, r: 50, label: 'Lampion pos' },
      { x: 565, y: 262, r: 56, label: 'Pohon besar' },
      { x: 90, y: 402, r: 50, label: 'Pal kilometer' },
      { x: 58, y: 160, r: 50, label: 'Gagak dan kelelawar' },
      { x: 355, y: 435, r: 52, label: 'Sepeda pos dan gerobak' },
      { x: 548, y: 432, r: 52, label: 'Warung kopi dan pos ronda' },
    ],
  },
  {
    id: 'kebun-teh-pagi',
    name: 'Kebun Teh Pagi',
    scene: 'kebunTehPagi',
    differences: [
      { x: 110, y: 80, r: 54, label: 'Matahari pagi' },
      { x: 470, y: 80, r: 50, label: 'Bangau dan kupu-kupu' },
      { x: 95, y: 275, r: 50, label: 'Atap pondok' },
      { x: 520, y: 300, r: 55, label: 'Papan teh dan kopi' },
      { x: 245, y: 375, r: 56, label: 'Keranjang pemetik' },
      { x: 420, y: 355, r: 52, label: 'Payung pemetik' },
      { x: 560, y: 435, r: 52, label: 'Semak bunga dan buah' },
      { x: 345, y: 440, r: 54, label: 'Gerobak teh' },
      { x: 75, y: 442, r: 50, label: 'Bebek dan angsa' },
      { x: 590, y: 205, r: 54, label: 'Pohon rindang dan cemara' },
    ],
  },
  {
    id: 'stasiun-kereta-senja',
    name: 'Stasiun Kereta Senja',
    scene: 'stasiunSenja',
    differences: [
      { x: 540, y: 90, r: 54, label: 'Matahari senja' },
      { x: 150, y: 235, r: 52, label: 'Asap lokomotif' },
      { x: 395, y: 345, r: 54, label: 'Gerbong hijau dan merah' },
      { x: 105, y: 330, r: 50, label: 'Lampu lokomotif' },
      { x: 320, y: 150, r: 55, label: 'Papan stasiun' },
      { x: 470, y: 170, r: 50, label: 'Jam stasiun' },
      { x: 55, y: 185, r: 50, label: 'Sinyal kereta' },
      { x: 115, y: 440, r: 52, label: 'Koper dan ransel' },
      { x: 305, y: 442, r: 52, label: 'Nampan dan keranjang buah' },
      { x: 525, y: 432, r: 52, label: 'Kucing dan anjing' },
    ],
  },
  {
    id: 'pasar-apung-pagi',
    name: 'Pasar Apung Pagi',
    scene: 'pasarApungPagi',
    differences: [
      { x: 90, y: 75, r: 54, label: 'Matahari pagi' },
      { x: 235, y: 375, r: 54, label: 'Dagangan buah dan sayur' },
      { x: 445, y: 290, r: 54, label: 'Payung perahu' },
      { x: 318, y: 288, r: 50, label: 'Topi penjual' },
      { x: 85, y: 300, r: 52, label: 'Perahu hijau dan merah' },
      { x: 555, y: 275, r: 52, label: 'Sangkar burung dan keranjang' },
      { x: 320, y: 165, r: 55, label: 'Papan pasar apung' },
      { x: 520, y: 80, r: 50, label: 'Camar dan balon' },
      { x: 95, y: 442, r: 52, label: 'Keranjang mangga dan ikan' },
      { x: 560, y: 420, r: 52, label: 'Lampion perahu' },
    ],
  },
];

export function getLevel(index) {
  const i = Math.max(0, Math.min(LEVELS.length - 1, index | 0));
  return LEVELS[i];
}
