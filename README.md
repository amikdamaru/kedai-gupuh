# Kedai Gupuh bu Diah

Dokumen ini adalah spesifikasi produk dan implementasi untuk membangun
game **Kedai Gupuh bu Diah**. Gunakan dokumen ini sebagai sumber utama
saat mengembangkan game. Jika ada detail implementasi yang belum
ditentukan, pilih solusi paling sederhana yang tetap konsisten dengan
spesifikasi dan catat asumsi tersebut.

## 1. Ringkasan Proyek

**Kedai Gupuh bu Diah** adalah game time-management memasak restoran
cepat saji. Pemain mengelola enam stasiun makanan dan minuman, menerima
pesanan pelanggan, menyiapkan produk, lalu menyerahkannya sebelum
kesabaran pelanggan habis.

### Target platform dan teknologi

-   Mobile-first Progressive Web App (PWA).
-   Orientasi portrait, rasio visual utama 9:16.
-   Dapat dimainkan di Chrome Android dan browser desktop.
-   Pada desktop, tampilkan area permainan portrait di tengah dengan
    lebar maksimum 480 px.
-   Pada perangkat mobile, game menyesuaikan viewport dan safe area.
-   Tidak menyediakan layout landscape.
-   Gunakan HTML, CSS, dan JavaScript vanilla; hindari framework besar.
-   Semua aset visual dan audio disimpan lokal. Tidak mengambil aset
    dari internet saat runtime.
-   Game harus dapat berjalan offline setelah pertama kali
    dimuat/di-install.
-   Tidak ada backend, akun, atau sinkronisasi cloud.

## 2. Prinsip Desain

-   Gaya ilustrasi 2D cartoon/chibi, outline tegas, bentuk sederhana,
    mudah dikenali pada layar kecil.
-   Palet utama: cream/beige, oranye/kuning, cokelat, dan aksen merah
    bata.
-   Semua stasiun memiliki dekorasi dan warna khas, tetapi tetap satu
    gaya visual.
-   Background dan peralatan stasiun bersifat statis.
-   Animasi sederhana menggunakan CSS/JavaScript bila memungkinkan.
-   Semua teks UI menggunakan Bahasa Indonesia.
-   Nama produk hanya digunakan sebagai ID internal; pesanan di dalam
    game menampilkan ikon, bukan nama teks.
-   Jangan menambahkan fitur yang tidak ditentukan seperti upgrade,
    sistem uang, rating, skor, tutorial, pengaturan, atau pemilihan
    hari.

## 3. Penyimpanan Progres

Gunakan Local Storage dengan tepat satu nilai progres:

-   `lastCompletedDay`: angka hari terakhir yang berhasil diselesaikan.
-   Nilai awal `0`.
-   Setelah hari berhasil diselesaikan, simpan nomor hari tersebut.
-   Hari berikutnya adalah `lastCompletedDay + 1`.
-   Jangan menyimpan progres hari yang sedang berjalan.
-   Jika pemain me-refresh, menutup tab, atau browser menghentikan sesi
    ketika hari masih berlangsung, hari tersebut dianggap gagal.
-   Saat game dibuka kembali, pemain mengulang hari yang sama dari pukul
    09:00 dengan skenario baru.
-   Tidak ada fitur reset progres.

## 4. Navigasi dan Layar

### 4.1 Menu utama

Tampilkan: - Logo/judul **Kedai Gupuh bu Diah**. - Satu tombol utama:
**MAIN**. - Informasi hari terakhir yang diselesaikan, bila ada.

Tidak perlu ilustrasi restoran sebagai background menu. Gunakan tampilan
grafis sederhana.

Menekan MAIN memulai hari berikutnya. Pemain baru memulai Hari ke-1.

### 4.2 Layar permainan

Komposisi vertikal: - 25% bagian atas: antrean pelanggan, dibagi menjadi
tiga lajur. - 65% bagian tengah: stasiun aktif. - 10% bagian bawah: HUD
hari, waktu, dan indikator enam stasiun.

HUD: - Label hari: `Hari ke - 1` (nomor mengikuti hari berjalan). - Jam
digital besar dengan format 24 jam, contoh `09:00`. - Enam titik
indikator stasiun. - Stasiun aktif: titik hijau solid. - Stasiun lain:
titik outline. - Titik indikator tidak dapat ditekan.

Perpindahan stasiun hanya dengan swipe kiri/kanan: - Satu swipe
berpindah tepat satu stasiun. - Tidak bisa melompati stasiun. - Swipe
keluar dari stasiun pertama/terakhir tidak melakukan apa-apa. - Gunakan
animasi slide otomatis sekitar 200--250 ms, bukan mengikuti posisi
jari. - Area antrean dan HUD tetap diam ketika stasiun berganti. - Swipe
dinonaktifkan selama pemain sedang drag objek. - Tidak ada bottom
navigation atau tombol navigasi stasiun. - Tidak ada pause.

### 4.3 Dialog Game Over

Tampilkan dialog di tengah layar di atas game yang masih terlihat dengan
overlay gelap. Tidak perlu animasi dialog.

Teks: \> Anda baru saja kehilangan pelanggan.

Tampilkan nomor hari dan satu tombol merah rounded: - **ULANG**

Tidak ada tombol kembali ke menu utama. Pelanggan yang menyebabkan Game
Over tetap terlihat. Menekan ULANG langsung mengulang hari yang sama
dari pukul 09:00 dengan skenario acak baru.

### 4.4 Dialog Hari Selesai

Tampilkan dialog di tengah layar di atas game yang masih terlihat dengan
overlay gelap. Ukurannya sedikit lebih besar daripada dialog Game Over
karena memuat statistik. Tidak perlu animasi.

Statistik yang ditampilkan hanya: - Total pelanggan dilayani. - Total
makanan dibuat (termasuk minuman dan dessert).

Tombol hijau rounded: - **LANJUT**

Menekan LANJUT langsung memulai hari berikutnya. Tidak ada skor atau
rating.

## 5. Waktu, Hari, dan Kesulitan

-   Hari operasional: 09:00--21:00.
-   Pada pukul 21:00, hentikan kedatangan pelanggan baru dan hentikan
    jam operasional.
-   Proses memasak dan timer kesabaran pelanggan tetap berjalan setelah
    pukul 21:00.
-   Waktu setelah pukul 21:00 adalah overtime.
-   Hari selesai jika seluruh pelanggan yang sudah datang telah dilayani
    dan semua antrean kosong.
-   Jika kesabaran pelanggan mana pun habis, termasuk saat overtime,
    langsung Game Over.
-   Pemain tidak wajib menyelesaikan seluruh pelanggan tepat pukul
    21:00.

### Kesulitan

-   Tier kesulitan naik setiap 10 hari.
-   Hari 1--10: Tier 1; Hari 11--20: Tier 2; dan seterusnya.
-   Tingkat kesulitan tidak ditampilkan kepada pemain.
-   Jumlah pelanggan, kompleksitas pesanan, dan distribusi tipe
    kesabaran dipengaruhi tier.
-   Ada batas maksimum kesulitan (cap). Nilai cap perlu ditentukan
    melalui balancing/testing.
-   Setelah mencapai cap, skenario tetap bervariasi secara acak dalam
    batas tier maksimum.

### Kedatangan pelanggan

-   Jadwal kedatangan menggabungkan periode ramai (jam makan siang dan
    malam) dengan kedatangan acak dalam setiap periode.
-   Jumlah pelanggan dan jadwal kedatangan dipengaruhi tier kesulitan.
-   Tidak ada batas maksimum antrean.
-   Tiga lajur antrean berjalan independen.
-   Maksimal satu pelanggan aktif di bagian depan setiap lajur, sehingga
    maksimal tiga pelanggan aktif sekaligus.
-   Pelanggan baru ditempatkan pada lajur dengan jumlah antrean paling
    sedikit. Jika seri, pilih secara acak.
-   Pelanggan berikutnya dalam lajur langsung aktif ketika pelanggan
    sebelumnya berhasil dilayani.
-   Pelanggan baru muncul langsung di antrean tanpa animasi masuk.

### Aktivasi pelanggan dan pesanan

-   Timer kesabaran baru dimulai ketika pelanggan mencapai posisi depan
    dan pesanan ditampilkan.
-   Pesanan dibuat saat pelanggan menjadi aktif, bukan saat masuk
    antrean.
-   Maksimal tiga item per pelanggan.
-   Item dapat berasal dari stasiun berbeda.
-   Item yang sama dapat muncul berulang dan ditampilkan sebagai ikon
    terpisah, bukan angka kuantitas.
-   Semua item pesanan terlihat sekaligus.
-   Item pesanan boleh diserahkan dalam urutan apa pun.
-   Pemain boleh menyerahkan item satu per satu; timer terus berjalan
    sampai semua item terpenuhi.
-   Penyerahan sebagian tidak menghentikan atau menambah waktu
    kesabaran.
-   Jika makanan salah, pelanggan menolak dan makanan kembali ke posisi
    asal. Pesanan tidak berubah dan timer tetap berjalan.
-   Jika kesabaran salah satu pelanggan aktif habis, langsung Game Over.

### Tipe kesabaran pelanggan

Ada tiga tipe: - Patient: waktu kesabaran paling panjang. - Normal:
waktu sedang. - Impatient: waktu paling pendek.

Durasi kesabaran dipengaruhi tipe pelanggan, jumlah item, dan
kompleksitas makanan. Karakteristik dasar setiap tipe tetap; bukan
diacak untuk tiap pelanggan.

## 6. Tampilan Antrean dan Pelanggan

-   Tiga lajur antrean dipisahkan dengan jarak atau perbedaan latar yang
    halus; hindari garis/border tegas.
-   Semua pelanggan antrean harus terlihat dalam satu layar tanpa scroll
    atau pelanggan tersembunyi.
-   Ukuran sprite pelanggan mengecil otomatis bila antrean bertambah
    panjang.
-   Pelanggan di belakang hanya menampilkan kepala dan bahu.
-   Pelanggan aktif tampil lebih besar dan lebih utuh.
-   Pelanggan antrean menggunakan ukuran yang sama satu sama lain,
    kecuali penyusutan otomatis karena kepadatan antrean.
-   Pelanggan aktif memiliki susunan informasi: balon pesanan di atas,
    bar kesabaran di bawah balon, lalu karakter.
-   Balon pesanan berwarna cream/terang, menampilkan 1--3 ikon produk
    tanpa label teks.
-   Ikon pesanan berukuran tetap, berada di tengah.
-   Saat item berhasil diserahkan, ikon tersebut menghilang; ikon
    tersisa bergeser dan kembali ke tengah. Tidak perlu checkmark.
-   Setiap pelanggan aktif memiliki bar kesabaran horizontal rounded.
-   Bar hanya tampil pada pelanggan aktif.
-   Latar bar netral cream/abu-abu.
-   Isi bar berkurang dari kanan ke kiri.
-   Warna hijau sampai sisa kesabaran di bawah 25%, lalu langsung merah.
    Tidak ada warna kuning.
-   Saat bar mencapai nol, langsung Game Over.

### Model karakter

Buat enam model dasar: - Patient pria: memakai kacamata. - Patient
wanita: memakai kacamata. - Normal pria: tanpa aksesori. - Normal
wanita: tanpa aksesori. - Impatient pria: memakai topi. - Impatient
wanita: memakai topi.

Setiap model memiliki dua ekspresi: - Normal. - Marah.

Total 12 variasi tampilan. Ekspresi marah menggunakan alis turun dan
mulut cemberut saja; jangan menambah perubahan mata/wajah lain atau
bubble emosi.

Ekspresi berubah langsung ketika kesabaran tersisa di bawah 25%, tanpa
transisi.

Ketika pelanggan berhasil dilayani, karakter mengecil lalu menghilang.
Tidak perlu animasi pergi untuk pelanggan Game Over.

## 7. Mekanisme Drag-and-Drop

-   Stok bahan tidak terbatas.
-   Setiap alat memiliki kapasitas tetap; tidak ada upgrade kapasitas.
-   Beberapa item dapat diproses bersamaan pada slot berbeda,
    masing-masing dengan timer sendiri.
-   Aktivitas berbeda pada stasiun yang sama dapat berlangsung
    bersamaan.
-   Proses tetap berjalan ketika pemain berpindah stasiun.
-   Semua state dan sisa timer harus tetap akurat saat kembali ke
    stasiun.
-   Item dapat diambil sebelum matang dan kembali ke state mentah.
-   Jika item dimasukkan kembali ke alat yang sama, progres memasak
    dimulai ulang dari nol.
-   Item tidak bisa dipindahkan langsung dari satu alat ke alat lain.
    Ambil dari stok kembali untuk memasukkan ke alat lain.
-   Makanan matang tetap valid tanpa batas waktu, kecuali item yang
    memiliki masa toleransi sebelum gosong.
-   Tidak ada penyimpanan makanan jadi. Makanan jadi harus langsung
    diserahkan ke pelanggan atau dibuang.
-   Kesalahan susunan atau bahan tambahan yang tidak sesuai membuat
    seluruh produk harus dibuang dan dibuat ulang.
-   Setiap stasiun memiliki tempat sampah.
-   Bahan mentah, produk salah, gosong, atau produk jadi dapat dibuang.
-   Saat objek dijatuhkan ke tempat sampah, objek langsung dihapus, slot
    kosong, tanpa animasi.
-   Produk jadi diserahkan dengan drag langsung ke pelanggan.
-   Penyerahan benar: objek langsung hilang dari asal dan diterima
    pelanggan; slot asal langsung kosong.
-   Penyerahan salah: pelanggan menolak dan objek kembali ke posisi
    asal; tidak ada penalti tambahan selain waktu kesabaran tetap
    berjalan.
-   Objek mengikuti jari saat drag, sedikit membesar/terangkat, dengan
    shadow lebih kuat.
-   Zona drop valid berubah warna saja; tidak perlu pulse.
-   Drop tidak valid atau resep salah: objek kembali ke posisi awal
    dengan animasi singkat.
-   Jika tujuan penuh, objek stok kembali ke stok.
-   Tidak ada timeout selama objek sedang di-drag.
-   Swipe stasiun dinonaktifkan selama drag.
-   Setiap satu item berhasil diserahkan, tampilkan efek sparkle kecil
    di sekitar pelanggan, meskipun pesanan belum lengkap.

## 8. Indikator Proses Memasak

-   Gunakan indikator pie/circular kecil yang mengikuti objek makanan
    dan tidak menutupi objek.
-   Selama memasak, pie hijau terisi searah jarum jam.
-   Saat matang, makanan membesar sebentar lalu kembali ke ukuran
    normal.
-   Jika item dapat gosong, indikator berubah merah dan menjadi
    countdown masa toleransi sebelum gosong.
-   Bagian merah yang menunjukkan sisa waktu berkurang searah jarum jam.
-   Saat gosong, objek bergetar sekali, berubah menjadi ilustrasi
    gosong, lalu indikator hilang.
-   Makanan gosong tetap berada di slot sampai dibuang.
-   Pizza tidak memiliki risiko gosong: indikator proses saja, lalu
    hilang saat matang.

## 9. Detail Enam Stasiun

### 9.1 Burger

Stok: - Roti bawah/atas (satu jenis roti). - Patty. - Sayuran. - Keju. -
Saus.

Peralatan: - Grill kapasitas 2 patty. - Tray perakitan kapasitas 2
burger.

Aturan: - Patty hanya dapat dimasukkan ke grill. - Patty boleh
dimasukkan kapan saja, tidak harus ada pesanan. - Jika grill penuh,
patty yang sedang dipegang tetap dapat berada di tangan; jika dijatuhkan
ke grill penuh, kembali ke stok. - Patty memiliki state mentah, memasak,
matang, gosong. - Patty matang dapat dipakai untuk semua jenis burger
dan tidak terkait pesanan tertentu. - Patty matang hanya dapat
dipindahkan ke tray yang sudah berisi roti bawah. - Patty matang tidak
dapat dikembalikan ke stok. - Tujuan patty matang hanya tray dengan roti
bawah atau tempat sampah. - Roti tidak dipanggang; langsung dari stok ke
tray. - Sayur, keju, dan saus langsung dari stok ke tray.

Urutan perakitan: 1. Roti bawah wajib. 2. Patty matang wajib. 3. Keju
opsional. 4. Sayuran opsional. 5. Saus wajib. 6. Roti atas wajib.

Keju harus sebelum sayuran. Tahap opsional yang tidak diperlukan dapat
dilewati. Bahan salah/tambahan yang tidak sesuai membatalkan seluruh
burger; buang dan ulangi. Komponen individual tidak dapat dikeluarkan
dari burger yang sedang dirakit.

Kapasitas dua burger di tray, masing-masing independen. Burger lengkap
langsung di-drag ke pelanggan.

Menu: - Burger Biasa: roti + patty + saus + roti. - Cheese Burger:
burger biasa + keju. - Healthy Burger: burger biasa + sayuran. - Special
Burger: burger biasa + keju + sayuran.

### 9.2 Hotdog

Stok: - Roti panjang. - Sosis. - Mustard.

Peralatan: - Grill sosis kapasitas 2. - Toaster roti kapasitas 2. - Tray
perakitan kapasitas 2 hotdog.

Aturan: - Sosis dan roti diproses secara terpisah dengan timer
masing-masing. - Keduanya memiliki state mentah, memasak, matang, dan
gosong. - Mustard langsung dari stok, tanpa proses.

Urutan perakitan: 1. Roti panggang. 2. Sosis matang. 3. Mustard hanya
untuk Hotdog Special, ditambahkan terakhir.

Menu: - Hotdog Biasa: roti + sosis. - Hotdog Special: roti + sosis +
mustard.

Hotdog lengkap langsung di-drag ke pelanggan.

### 9.3 Deep Fried Food

Stok: - Kentang beku. - Nugget beku. - Ayam beku berupa paha
bawah/drumstick.

Peralatan: - Fryer dengan 3 slot independen. - Tray dengan kapasitas 3
wadah. - Holder kentang. - Box makanan.

Aturan: - Semua jenis bahan dapat masuk ke slot fryer mana pun. - Tiap
slot memiliki timer sendiri; durasi tiap jenis makanan berbeda. - State:
beku/mentah, menggoreng, matang keemasan, gosong. - Wadah harus
disiapkan di tray terlebih dahulu, baru makanan matang dipindahkan ke
wadah. - Kentang menggunakan holder khusus. - Nugget dan ayam
menggunakan box. - Satu wadah adalah satu porsi: - Kentang: satu porsi
standar. - Nugget: tepat 4 buah. - Ayam: 1 paha bawah/drumstick. -
Ketika makanan matang dimasukkan ke wadah yang benar, tampil sebagai
produk siap saji (kentang tersusun, 4 nugget, atau satu paha ayam). -
Wadah lengkap langsung di-drag ke pelanggan. - Makanan akan gosong jika
dibiarkan di minyak setelah matang.

### 9.4 Pizza

Stok: - Adonan pizza bulat. - Pepperoni merah. - Nanas kuning.

Peralatan: - Area persiapan kapasitas 1 pizza. - Oven kapasitas 1 pizza.

Aturan: - Adonan yang diletakkan di area persiapan otomatis melebar
menjadi bentuk pizza. - Permukaan topping berupa matriks 3×3 dengan
posisi 1--9. - Pepperoni mengisi posisi 1, 3, 5, 7, 9. Satu drag
pepperoni mengisi kelima posisi sekaligus. - Nanas mengisi posisi 2, 4,
6, 8. Satu drag nanas mengisi keempat posisi sekaligus. - Urutan topping
bebas; topping dapat ditambahkan terpisah dan progres tersimpan. - Semua
posisi harus terisi sesuai resep. - Menu: - Pizza Pepperoni: 5
pepperoni. - Pizza Nanas: 4 nanas. - Pizza Special: pepperoni dan
nanas. - Setelah topping lengkap, drag pizza ke oven. - Pizza matang
setelah timer memasak selesai. - Pizza tidak dapat gosong dan dapat
dibiarkan di oven tanpa batas waktu. - Pizza diserahkan langsung dari
oven ke pelanggan, tanpa tray atau kemasan. - Topping salah mengharuskan
seluruh pizza dibuang. Topping tidak dapat dilepas satu per satu. -
Adonan tanpa topping boleh dibuang dan diganti.

### 9.5 Drinks

Stok: - Gelas Normal. - Gelas Tall.

Terdapat 10 dispenser rasa: 1. Brown. 2. Pink. 3. White (susu). 4. Clear
(air mineral). 5. Blue. 6. Red. 7. Green. 8. Yellow. 9. Orange. 10.
Purple.

Aturan: - Setiap dispenser hanya mengisi satu gelas pada satu waktu. -
Sepuluh dispenser bekerja independen. - Proses instan: gelas dari stok
yang di-drag ke dispenser langsung menjadi produk siap. - Produk siap
langsung di-drag ke pelanggan. - Kedua ukuran gelas tersedia untuk
setiap rasa: total 20 kombinasi. - Gelas Tall harus terlihat lebih
tinggi dan berisi lebih banyak daripada Normal. - Tidak ada tray, proses
memasak, timer, atau risiko gosong.

### 9.6 Dessert

Produk hanya es krim.

Stok: - Cup. - Cone.

Terdapat 5 dispenser rasa: 1. Brown. 2. Pink. 3. White (susu). 4. Green.
5. Yellow.

Aturan: - Setiap dispenser menangani satu kemasan pada satu waktu. -
Pengisian instan. - Es krim siap langsung di-drag ke pelanggan. - Total
10 kombinasi rasa dan kemasan. - Tidak ada tray, memasak, timer, atau
risiko gosong.

## 10. Audio

Audio tidak termasuk aset yang dibuat dalam proyek ini. Pengembang akan
menambahkan audio sendiri.

Ketentuan implementasi: - Pemain menyediakan BGM bebas hak cipta. - BGM
satu loop berkelanjutan melewati perpindahan stasiun dan hari. - BGM
baru mulai setelah interaksi tombol MAIN untuk mematuhi autoplay policy
browser. - BGM tetap berjalan bersamaan dengan SFX, termasuk saat Game
Over dan Hari Selesai. - Tidak ada ducking, penghentian, atau kontrol
volume/mute. - SFX sebaiknya dibuat dengan Web Audio API, bukan aset
audio berlisensi. - Kelompok SFX: 1. Fry/grill: bunyi sesaat saat item
diletakkan, bukan suara kontinu. 2. Penempatan objek. 3. Dispenser. 4.
Pelanggan menjadi aktif/pesanan muncul, bukan saat masuk antrean. 5.
Pelanggan berhasil dilayani. 6. Game Over. 7. Hari Selesai. - Tidak
perlu mekanisme rumit untuk memulihkan audio jika browser
menghentikannya di background.

## 11. Background dan Aset Visual

Buat enam background stasiun yang konsisten secara gaya: 1. Burger. 2.
Hotdog. 3. Deep Fried Food. 4. Pizza. 5. Drinks. 6. Dessert.

Background bersifat statis. Peralatan juga statis, kecuali objek
interaktif yang dipindahkan pemain.

Aset visual perlu disediakan terpisah agar dapat diposisikan dan
dianimasikan di dalam game. Hindari menggunakan satu gambar kolase
sebagai aset runtime.

### Inventaris aset minimum

-   Logo utama dan ikon aplikasi PWA.
-   Enam karakter pelanggan dasar, masing-masing dengan ekspresi normal
    dan marah.
-   Sprite pelanggan aktif dan tampilan antrean (dapat diturunkan dari
    aset karakter yang sama melalui scaling/cropping).
-   Enam background stasiun.
-   Peralatan: grill burger, tray burger, grill sosis, toaster, tray
    hotdog, fryer 3 slot, tray deep fried, area persiapan pizza, oven
    pizza, dispenser minuman, dispenser es krim, holder kentang, box
    makanan, cup normal/tall, cup dessert, cone.
-   Bahan dan state memasak sesuai detail masing-masing stasiun.
-   Produk jadi seluruh menu.
-   Ikon pesanan untuk semua produk.
-   Tombol MAIN, ULANG, LANJUT.
-   HUD hari dan waktu.
-   Indikator enam stasiun.
-   Bar kesabaran.
-   Balon pesanan.
-   Tempat sampah.
-   Efek sparkle saat penyerahan.
-   Indikator pie proses dan countdown gosong.
-   Efek scale saat matang, shake saat gosong, serta transisi pelanggan
    selesai.
-   Dialog Game Over dan Hari Selesai.

Gunakan PNG transparan untuk objek individual jika memungkinkan. Aset
yang bisa dibangun dari kombinasi layer atau CSS tidak perlu digambar
berulang. Sprite sheet boleh digunakan bila setiap frame memiliki ukuran
konsisten, posisi jelas, dan mudah dipotong.

Lembar aset gabungan yang pernah dibuat hanya referensi gaya/arah
visual, bukan aset final siap pakai. Jangan menganggap semua objek di
dalamnya sudah tersedia sebagai file individual atau sudah lengkap.

## 12. Timer dan Backgrounding

Game harus menggunakan perhitungan berbasis timestamp untuk waktu
operasional, timer memasak, dan kesabaran pelanggan.

Jangan hanya mengandalkan penambahan waktu dari `setInterval`, karena
tab dapat ditangguhkan saat aplikasi berada di background atau layar
ponsel terkunci.

Saat pemain kembali: - Hitung waktu yang benar-benar telah berlalu. -
Perbarui seluruh proses memasak dan kesabaran pelanggan. - Jika timer
kesabaran sudah habis, tampilkan Game Over. - Jika jam operasional
melewati 21:00, hentikan kedatangan baru dan lanjutkan overtime sesuai
aturan.

Jika browser menutup atau halaman di-refresh, sesi hari berjalan tidak
dilanjutkan; pemain mengulang hari yang sama dari awal.

## 13. Rekomendasi Struktur Proyek

Struktur berikut adalah rekomendasi awal; boleh disesuaikan tanpa
mengubah aturan gameplay.

``` text
kedai-gupuh-bu-diah/
├── index.html
├── manifest.json
├── service-worker.js
├── README.md
├── assets/
│   ├── images/
│   │   ├── branding/
│   │   ├── customers/
│   │   ├── backgrounds/
│   │   ├── ui/
│   │   ├── equipment/
│   │   ├── burger/
│   │   ├── hotdog/
│   │   ├── fried-food/
│   │   ├── pizza/
│   │   ├── drinks/
│   │   └── dessert/
│   └── audio/
├── css/
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   └── animations.css
└── js/
    ├── app.js
    ├── state.js
    ├── storage.js
    ├── game-clock.js
    ├── difficulty.js
    ├── customers.js
    ├── queue.js
    ├── orders.js
    ├── drag-drop.js
    ├── stations/
    │   ├── burger.js
    │   ├── hotdog.js
    │   ├── fried-food.js
    │   ├── pizza.js
    │   ├── drinks.js
    │   └── dessert.js
    └── ui/
        ├── menu.js
        ├── hud.js
        ├── dialogs.js
        └── station-navigation.js
```

## 14. Aturan Implementasi dan Kualitas

-   Pisahkan data resep, konfigurasi timer, dan logika game dari
    rendering UI.
-   Gunakan satu sumber state game yang konsisten.
-   Proses memasak harus tetap berjalan walau stasiun tidak sedang
    ditampilkan.
-   Tiap slot alat memiliki identitas dan timer sendiri.
-   Drag-and-drop harus mendukung sentuhan mobile dan mouse desktop.
-   Cegah swipe stasiun ketika drag sedang berlangsung.
-   Pastikan area drop dan target pelanggan cukup besar untuk layar
    sentuh.
-   Jangan mengandalkan hover sebagai satu-satunya petunjuk interaksi.
-   Jangan menambahkan scroll pada area antrean atau area utama game.
-   Uji berbagai tinggi layar ponsel, safe area, dan ukuran viewport.
-   Uji antrean panjang dan tiga pelanggan aktif bersamaan.
-   Uji beberapa proses memasak berjalan bersamaan pada stasiun berbeda.
-   Uji pergantian stasiun ketika timer berjalan.
-   Uji overtime, Game Over, pengulangan hari, dan penyimpanan progres.
-   Uji refresh/penutupan halaman saat hari berjalan.
-   Uji PWA offline setelah instalasi dan pemuatan awal.

## 15. Hal yang Masih Perlu Ditentukan Saat Balancing

Beberapa angka belum ditetapkan secara final. Jangan mengarang angka
seolah-olah sudah menjadi keputusan desain. Buat konfigurasi terpusat
agar mudah disesuaikan saat playtesting.

-   Durasi memasak setiap bahan.
-   Durasi toleransi sebelum bahan gosong.
-   Durasi kesabaran dasar untuk tiap tipe pelanggan.
-   Pengaruh jumlah item dan kompleksitas terhadap kesabaran.
-   Jumlah pelanggan per hari dan distribusi waktu kedatangan.
-   Batas maksimum tier kesulitan.
-   Detail probabilitas jenis pelanggan dan kombinasi pesanan.
-   Dimensi final tiap aset dan ukuran sprite setelah aset individual
    diproduksi.

## 16. Prioritas Pengerjaan

1.  Siapkan kerangka PWA, viewport portrait, state game, dan penyimpanan
    progres.
2.  Bangun sistem waktu berbasis timestamp dan sistem hari.
3.  Bangun antrean tiga lajur, aktivasi pelanggan, pesanan, patience
    timer, dan Game Over.
4.  Bangun navigasi enam stasiun dan sistem drag-and-drop.
5.  Implementasikan mekanisme masing-masing stasiun sesuai resep dan
    aturan di dokumen ini.
6.  Integrasikan aset visual individual. Gunakan lembar referensi yang
    tersedia hanya sebagai acuan gaya.
7.  Implementasikan HUD, dialog, efek, dan animasi.
8.  Tambahkan audio sesuai bagian Audio.
9.  Lakukan balancing dan pengujian menyeluruh.
10. Pastikan PWA dapat di-install dan dimainkan offline.

**Prinsip utama:** pertahankan aturan gameplay yang tertulis di README
ini. Jika ada detail yang ambigu, pilih implementasi paling sederhana,
jangan menambah fitur baru, dan dokumentasikan asumsi yang diambil.
