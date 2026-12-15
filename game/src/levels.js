// Data tiga level PASAR MALAM NUSANTARA (v2).
// Ruang koordinat tiap panel: 640 x 480. Setiap level punya 7 perbedaan besar
// berupa swap objek/bentuk/warna yang terbaca di thumbnail.
// Field perbedaan: x, y = pusat; r = jari-jari area ketuk; label = nama ramah pemain.

export const PANEL_WIDTH = 640;
export const PANEL_HEIGHT = 480;
export const DIFFERENCES_PER_LEVEL = 7;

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
    ],
  },
];

export function getLevel(index) {
  const i = Math.max(0, Math.min(LEVELS.length - 1, index | 0));
  return LEVELS[i];
}
