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
- **Setelah mengubah file apa pun**, jalankan `node tools/update-sw.mjs`
  sebelum `git push`. Alat ini memperbarui daftar cache dan versi service
  worker secara otomatis dari isi file. Kalau langkah ini terlewat, HP pemain
  tetap memakai versi lama yang tersimpan.

## Aset gambar

Semua gambar adalah file terpisah di `assets/images/`:

| Folder | Isi |
|---|---|
| `customers/` | 6 model × ekspresi `normal`/`marah`, plus versi `-antre` (kepala & bahu) |
| `burger/` | `lapis-*.svg` (lapisan perakitan), `patty-mentah/matang/gosong`, `stok-*` |
| `hotdog/` | roti & sosis per state memasak, `hotdog-roti[-sosis][-mustard]`, `stok-mustard` |
| `fried-food/` | `kentang/nugget/ayam-beku/matang/gosong`, `holder-*`, `box-*` |
| `pizza/` | `pizza-{polos,pepperoni,nanas,special}-{mentah,matang}`, `stok-*` |
| `drinks/` | `gelas-{normal,tall}-{rasa/kosong}`, `dispenser-{rasa}` |
| `dessert/` | `{cup,cone}-{rasa/kosong}`, `dispenser-{rasa}` |
| `ui/` | tempat sampah, sparkle |
| `branding/` | logo menu, ikon PWA |

Nama rasa: cokelat, pink, putih, bening, biru, merah, hijau, kuning, oranye, ungu.

**Mengganti gambar secara manual:** simpan gambar baru dengan nama yang sama tapi
berekstensi `.webp` (latar transparan, rasio sama dengan SVG-nya), lalu jalankan
`node tools/update-sw.mjs`. Game otomatis memakai `.webp` jika file itu ada, dan
memakai SVG jika tidak ada. Kalau file `.webp` dihapus, game kembali memakai SVG.

- **Lapisan burger** (`burger/lapis-*.svg`) digambar di kanvas 100×100 dengan
  dasar lapisan di y = 90. Game menyusunnya bertumpuk, jadi gambar pengganti
  harus mengikuti posisi dasar yang sama.

**Membuat gambar dengan ChatGPT (17 prompt):** ikuti `tools/ai/PROMPT.md`.
Ringkasnya:
1. Upload lembar referensi dari `tools/ai/referensi/` beserta prompt-nya.
2. Simpan hasil ke `tools/ai/hasil/`.
3. Jalankan `node tools/ai-import.mjs`.

Skrip import akan:
- memotong tiap objek dan menghapus latar polos jika ada;
- menyesuaikan ukuran dan posisi dengan gambar lama;
- membuat 10 rasa minuman dan 5 rasa es krim dari versi hijau, serta versi
  antrean pelanggan;
- menyimpan semuanya sebagai `.webp`, lalu membuat pratinjau di `tools/ai/preview/`.

Prompt 8-17 membuat latar (menu, antrean, 6 stasiun) dan peralatan. Latar dipotong
pas ukuran layar dengan meja tetap di bawah. Peralatan direntangkan pas ke kotak
alatnya, jadi posisi slot di gambar harus sama dengan referensi. Referensinya
diambil dari tangkapan layar game. Selama file `assets/images/latar/*.webp` atau
`assets/images/peralatan/*.webp` belum ada, game memakai tampilan CSS lama
(lihat `js/art/scenery.js`).

Isi lembar diatur di `tools/ai/sheets.mjs` (1-7) dan `tools/ai/scenery-sheets.mjs` (8-17). Skrip-skrip ini membutuhkan Node.js
dan Chrome atau Edge terpasang.

**Membuat ulang SVG bawaan:** kode penggambarnya ada di `tools/art-src/`.
`node tools/export-assets.mjs` hanya menulis file yang belum ada, jadi hasil
editmu aman. Tambahkan `--force` untuk menimpa semua file dengan versi bawaan.

Yang tetap dibuat dengan CSS (`css/components.css`): tombol, balon pesanan, bar
kesabaran, HUD, dan dialog. Latar dan peralatan juga digambar dengan CSS sampai
gambar dari prompt 8-17 di-import.

## Keputusan yang disepakati

1. **Aset visual** berupa file SVG terpisah di `assets/images/` (lihat bagian
   *Aset gambar*). Background stasiun dan peralatan berbentuk wadah dibangun
   dengan CSS.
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
js/art/paths.js     peta ID internal -> file gambar
js/art/*.js         pemuat gambar (img) + penyusun lapisan burger
js/art/asset-list.js  daftar gambar untuk preload (dibuat otomatis)
tools/              exporter SVG, updater service worker, alur ChatGPT (tools/ai*)
```
