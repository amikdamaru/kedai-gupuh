# Catatan Implementasi — Kedai Gupuh bu Diah

Spesifikasi utama ada di `README.md`. Dokumen ini mencatat cara menjalankan
game, keputusan yang sudah disepakati, dan asumsi untuk detail yang belum
ditentukan di README.

## Menjalankan

- **Di komputer:** buka `http://localhost/kedai_gupuh/` (XAMPP/Apache).
  Game memakai ES module, jadi tidak bisa dibuka langsung lewat `file://`.
- **Install di HP (Chrome Android):** service worker dan tombol install hanya
  aktif di **HTTPS** (atau `localhost`). Kalau dibuka lewat IP jaringan lokal
  dengan `http://192.168.x.x`, game bisa dimainkan tapi tidak bisa di-install
  dan tidak bisa offline. Untuk install di HP, unggah folder ini ke hosting
  HTTPS (misalnya GitHub Pages atau Netlify), buka di Chrome, lalu pilih
  menu ⋮ → *Tambahkan ke layar utama / Install aplikasi*.
- **BGM:** letakkan musik bebas hak cipta di `assets/audio/bgm.mp3`.
- **Setelah mengubah file apa pun:** naikkan `CACHE_VERSION` di
  `service-worker.js`. Kalau versinya tidak dinaikkan, pemain tetap
  mendapat versi lama dari cache. File baru juga harus ditambahkan ke
  daftar `PRECACHE`.

## Keputusan yang disepakati

1. **Aset visual** digambar sebagai SVG di dalam kode (`js/art/`). Tiap objek
   adalah aset terpisah (bukan kolase). Peralatan berbentuk wadah/slot (grill,
   tray, fryer, oven, dll.) dan background stasiun dibangun dengan CSS
   (`css/components.css`). Ikon PWA: `assets/images/branding/`.
2. **Angka balancing** diisi nilai SEMENTARA di satu file: `js/config.js`
   (durasi memasak/gosong, kesabaran, jumlah pelanggan, distribusi
   kedatangan, cap tier = 5, dll.).
3. **Deep fried:** 1 slot fryer = 1 porsi (kentang 1 porsi, nugget 4 buah,
   ayam 1 paha). Holder dan box diambil dari stok tak terbatas ke tray.
4. **Menu:** keenam stasiun dapat muncul di pesanan sejak Hari ke-1. Tier
   menaikkan jumlah item per pesanan, porsi varian menu yang lebih rumit,
   dan porsi pelanggan impatient.

## Asumsi detail (README tidak menyebutkan)

- **Durasi hari:** 1 menit game = 0,5 detik nyata, jadi 09:00–21:00 = 6 menit
  nyata (`REAL_MS_PER_GAME_MINUTE`). Jam berhenti di 21:00 saat overtime.
- **Roti burger:** satu jenis stok. Roti yang dijatuhkan ke tray kosong
  menjadi roti bawah; roti yang dijatuhkan ke burger yang sedang dirakit
  menjadi roti atas dan menutup burger. Burger baru bisa diserahkan setelah
  roti atas dipasang.
- **Bahan salah:** bahan stok apa pun dapat ditambahkan ke burger/hotdog yang
  sedang dirakit. Jika susunannya tidak cocok dengan resep, produk tetap
  terlihat dan pelanggan akan menolaknya, jadi produk harus dibuang. Pengecualian
  yang ditolak langsung karena tidak masuk akal secara fisik: dua sosis atau
  dua mustard di satu hotdog, topping yang sama dua kali pada pizza, dan
  makanan goreng ke wadah yang salah.
- **Hotdog:** tray kosong hanya menerima roti panggang dari toaster. Hotdog
  dianggap jadi setelah ada sosis; mustard yang ditambahkan sebelum sosis
  membuat hotdog salah.
- **Mengambil item sebelum matang:** item yang diangkat dari alat dapat
  dijatuhkan ke slot kosong mana pun di alat yang sama, atau ke slot asalnya;
  progres memasak dimulai lagi dari nol. Jika dijatuhkan di tempat yang tidak
  valid, item kembali ke slot asal dan progresnya tidak di-reset. Selama
  dipegang, item tetap memasak.
- **Pizza di area persiapan** baru bisa masuk oven jika sudah punya minimal
  satu jenis topping. Pizza mentah yang diangkat dari oven hanya bisa
  dimasukkan kembali ke oven (mulai dari nol) atau dibuang.
- **"Total makanan dibuat"** = jumlah item (termasuk minuman dan dessert)
  yang berhasil diserahkan ke pelanggan pada hari itu.
- **Bahan dari stok** yang dijatuhkan ke tempat sampah langsung hilang tanpa
  efek apa pun.
- **Zona drop:** selama drag, semua zona valid berubah warna, dan zona di bawah
  jari diberi warna lebih kuat. Pelanggan aktif hanya menjadi zona valid
  saat yang dipegang adalah produk jadi.
- **Penolakan** memakai SFX pendek tambahan. Ini hanya bunyi, tidak menambah
  penalti.
- **Pelanggan pertama** dijadwalkan datang paling lambat pukul 09:05 agar
  awal hari tidak kosong. Jarak minimum antar kedatangan adalah 4 menit game.
- **Model pelanggan** punya warna baju tetap per model (6 model × 2
  ekspresi = 12 variasi).
- **Papan kecil berisi ikon** di pojok kiri atas tiap stasiun membantu pemain
  mengenali stasiun. Papan ini hanya dekorasi dan tidak bisa ditekan.

## Struktur kode

```
js/config.js        angka balancing (SEMENTARA)
js/menu.js          data resep & varian menu
js/state.js         satu sumber state game
js/day.js           siklus hari, tick berbasis timestamp, Game Over, selesai, penyerahan
js/game-clock.js    jam game dari Date.now()
js/difficulty.js    jadwal kedatangan & tipe pelanggan per tier
js/orders.js        pesanan & durasi kesabaran
js/queue.js         antrean 3 lajur, aktivasi pelanggan
js/drag-drop.js     drag-and-drop (pointer events: sentuh & mouse)
js/audio.js         BGM + SFX Web Audio
js/stations/*.js    logika & tampilan tiap stasiun
js/ui/*.js          antrean, stasiun, HUD, dialog, menu, navigasi swipe, efek
js/art/*.js         aset SVG
```
