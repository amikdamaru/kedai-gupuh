// =====================================================================
// KONFIGURASI TERPUSAT
// ---------------------------------------------------------------------
// SEMUA ANGKA DI FILE INI ADALAH NILAI SEMENTARA (belum final).
// README bagian 15 menyatakan angka balancing belum ditetapkan, jadi
// nilai-nilai di bawah hanyalah titik awal untuk playtesting.
// Ubah di sini saja; logika game membaca semua angka dari file ini.
// =====================================================================

export const CONFIG = {
  // --- Waktu operasional -------------------------------------------
  OPEN_MINUTE: 9 * 60,   // 09:00
  CLOSE_MINUTE: 21 * 60, // 21:00
  // SEMENTARA: berapa milidetik nyata untuk 1 menit di jam game.
  // 500 ms -> 12 jam game = 6 menit nyata.
  REAL_MS_PER_GAME_MINUTE: 500,

  // --- Durasi memasak (detik nyata) - SEMENTARA ----------------------
  // cook: lama sampai matang. burn: masa toleransi sebelum gosong
  // (null = tidak bisa gosong).
  COOK: {
    patty:   { cook: 8,  burn: 9 },
    sausage: { cook: 6,  burn: 9 },
    hotbun:  { cook: 4,  burn: 8 },
    fries:   { cook: 6,  burn: 9 },
    nugget:  { cook: 7,  burn: 9 },
    chicken: { cook: 10, burn: 9 },
    pizza:   { cook: 12, burn: 8 },  // gosong -> langsung hilang dari oven
  },

  // --- Kesabaran pelanggan (detik nyata) - SEMENTARA -----------------
  PATIENCE_BASE: { patient: 70, normal: 52, impatient: 38 },
  // Tambahan kesabaran per item = PATIENCE_PER_COMPLEXITY x kompleksitas
  PATIENCE_PER_COMPLEXITY: 9,
  // Kompleksitas tiap produk (dipakai untuk menambah waktu kesabaran)
  COMPLEXITY: {
    burger_biasa: 2.5, burger_cheese: 2.8, burger_healthy: 2.8, burger_special: 3.1,
    hotdog_biasa: 2.2, hotdog_special: 2.4,
    fries: 1.6, nugget: 1.8, chicken: 2.1,
    pizza_pepperoni: 3.0, pizza_nanas: 3.0, pizza_special: 3.3,
    drink: 0.8, icecream: 0.8,
  },
  // Ambang ekspresi marah & bar merah (sisa kesabaran < 25%)
  ANGRY_THRESHOLD: 0.25,

  // --- Kesulitan - SEMENTARA ------------------------------------------
  DAYS_PER_TIER: 10,
  MAX_TIER: 5, // cap kesulitan

  // Per tier (index 0 = Tier 1). Tier di atas MAX_TIER memakai nilai terakhir.
  TIERS: [
    { gap: 28, items: [0.70, 0.25, 0.05], types: [0.50, 0.40, 0.10], complexBias: 0.15 },
    { gap: 24, items: [0.55, 0.35, 0.10], types: [0.40, 0.42, 0.18], complexBias: 0.30 },
    { gap: 20, items: [0.45, 0.38, 0.17], types: [0.32, 0.43, 0.25], complexBias: 0.45 },
    { gap: 17, items: [0.35, 0.40, 0.25], types: [0.26, 0.44, 0.30], complexBias: 0.60 },
    { gap: 15, items: [0.28, 0.42, 0.30], types: [0.20, 0.45, 0.35], complexBias: 0.75 },
  ],
  // gap: jarak rata-rata antar pelanggan (menit game; 1 menit game = 0,5 detik)
  //      di jam biasa. Di jam makan dibagi weight periode (lebih rapat).
  // items: peluang pesanan berisi 1 / 2 / 3 item
  // types: peluang tipe patient / normal / impatient
  // complexBias: 0..1, makin besar makin sering varian menu yang rumit

  // --- Distribusi kedatangan - SEMENTARA --------------------------------
  // Periode dalam menit game; weight = kepadatan relatif per menit.
  ARRIVAL_PERIODS: [
    { from: 9 * 60,       to: 11 * 60,      weight: 1.0 },
    { from: 11 * 60,      to: 13 * 60 + 30, weight: 1.6 }, // makan siang
    { from: 13 * 60 + 30, to: 17 * 60,      weight: 1.0 },
    { from: 17 * 60,      to: 19 * 60 + 30, weight: 1.6 }, // makan malam
    { from: 19 * 60 + 30, to: 20 * 60 + 50, weight: 1.0 },
  ],
  // Jarak antar kedatangan (menit game): acak 60%-140% dari rata-rata, dibatasi min/maks
  MIN_ARRIVAL_GAP: 4,
  MAX_ARRIVAL_GAP: 30,
  // Kalau tidak ada pelanggan sama sekali, pelanggan berikutnya dipercepat
  // agar datang paling lambat sekian ms kemudian (jadwal sisanya ikut maju).
  EMPTY_MAX_WAIT_MS: 2500,

  // --- Uang -----------------------------------------------------------
  MONEY_PER_ITEM: [1, 5], // tiap item yang diterima pembeli: acak $1-$5
  MONEY_PENALTY: 1,       // buang ke tempat sampah / pizza gosong di oven

  // --- UI -------------------------------------------------------------
  SWIPE_MIN_PX: 40,
  STATION_SLIDE_MS: 220,
  RETURN_ANIM_MS: 160,
};

export function tierForDay(day) {
  const t = Math.floor((day - 1) / CONFIG.DAYS_PER_TIER) + 1;
  return Math.min(t, CONFIG.MAX_TIER);
}

export function tierConfig(day) {
  const t = tierForDay(day);
  return CONFIG.TIERS[Math.min(t, CONFIG.TIERS.length) - 1];
}
