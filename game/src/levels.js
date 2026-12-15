// Data tiga level PASAR MALAM NUSANTARA.
// Ruang koordinat tiap panel: 640 x 480. Setiap level punya 7 perbedaan besar.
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
      { x: 170, y: 92, r: 50, label: 'Kabin bianglala' },
      { x: 430, y: 110, r: 52, label: 'Lampion besar' },
      { x: 330, y: 175, r: 50, label: 'Balon kuning' },
      { x: 475, y: 315, r: 50, label: 'Kucing di atap' },
      { x: 150, y: 355, r: 55, label: 'Papan warung' },
      { x: 320, y: 435, r: 55, label: 'Tenda depan' },
    ],
  },
  {
    id: 'pelabuhan-senja',
    name: 'Pelabuhan Senja',
    scene: 'pelabuhanSenja',
    differences: [
      { x: 320, y: 150, r: 56, label: 'Matahari' },
      { x: 90, y: 135, r: 52, label: 'Lampu mercusuar' },
      { x: 305, y: 295, r: 55, label: 'Layar perahu' },
      { x: 485, y: 90, r: 48, label: 'Camar' },
      { x: 560, y: 275, r: 50, label: 'Bendera dermaga' },
      { x: 150, y: 390, r: 55, label: 'Papan ikan' },
      { x: 475, y: 400, r: 50, label: 'Jangkar' },
    ],
  },
  {
    id: 'pos-jalan-raya',
    name: 'Pos Jalan Raya',
    scene: 'posJalanRaya',
    differences: [
      { x: 520, y: 70, r: 52, label: 'Bintang besar' },
      { x: 160, y: 260, r: 52, label: 'Jendela pos' },
      { x: 350, y: 225, r: 55, label: 'Papan penunjuk' },
      { x: 450, y: 330, r: 50, label: 'Karung surat' },
      { x: 250, y: 150, r: 50, label: 'Lampion pos' },
      { x: 565, y: 280, r: 56, label: 'Pohon besar' },
      { x: 90, y: 400, r: 50, label: 'Pal kilometer' },
    ],
  },
];

export function getLevel(index) {
  const i = Math.max(0, Math.min(LEVELS.length - 1, index | 0));
  return LEVELS[i];
}
