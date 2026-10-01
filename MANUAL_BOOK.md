<<<<<<< HEAD
# 📖 MANUAL BOOK & PANDUAN PENGGUNAAN BOT ACADEMIC ASSISTANT "SHION"
=======
# 📖 MANUAL BOOK & PANDUAN PENGGUNAAN BOT ACADEMIC ASSISTANT
>>>>>>> origin/final_asli_coy
**Program Studi S1 Kecerdasan Artifisial - Universitas Negeri Surabaya**

---

## 📌 Daftar Isi
<<<<<<< HEAD
1. [Tentang Sistem & Profil Shion](#1-tentang-sistem--profil-shion)
=======
1. [Tentang Sistem](#1-tentang-sistem)
>>>>>>> origin/final_asli_coy
2. [Hierarki Hak Akses & Peran Pengguna (User Roles)](#2-hierarki-hak-akses--peran-pengguna)
3. [Panduan Inisialisasi & Setup Grup Kelas](#3-panduan-inisialisasi--setup-grup-kelas)
4. [Fitur Jadwal Kuliah & Jadwal Pengganti](#4-fitur-jadwal-kuliah--jadwal-pengganti)
5. [Fitur Manajemen Tugas & Deadline](#5-fitur-manajemen-tugas--deadline)
6. [Fitur Presensi RFID IoT & Rekapitulasi Excel](#6-fitur-presensi-rfid-iot--rekapitulasi-excel)
7. [Fitur Penanggung Jawab (PJ) Mata Kuliah](#7-fitur-penanggung-jawab-pj-mata-kuliah)
<<<<<<< HEAD
8. [Fitur Informasi Dosen & Notifikasi Interaktif Mengajar](#8-fitur-informasi-dosen--notifikasi-interaktif-mengajar)
9. [Fitur Monitoring Presensi untuk Orang Tua (Ortu)](#9-fitur-monitoring-presensi-untuk-orang-tua-ortu)
10. [Sistem AI NLP Ollama Qwen & Navigasi Menu Interaktif](#10-sistem-ai-nlp-ollama-qwen--navigasi-menu-interaktif)
11. [Kontak Teknisi & Bantuan Sistem (Tabel Admin)](#11-kontak-teknisi--bantuan-sistem-tabel-admin)
12. [Tabel Ringkasan Perintah (Cheat Sheet)](#12-tabel-ringkasan-perintah-cheat-sheet)

---

## 1. Tentang Sistem & Profil Shion

**Shion** adalah asisten cerdas WhatsApp resmi untuk operasional akademik Program Studi S1 Kecerdasan Artifisial Universitas Negeri Surabaya (UNESA). Sistem ini terintegrasi secara langsung dengan:
- **Database PostgreSQL** (`absensi_KA`): Database terpusat untuk jadwal perkuliahan, tugas, presensi RFID, dosen, PJ, mahasiswa, dan orang tua.
- **Perangkat Pemindai Tap RFID IoT**: Pencatatan kehadiran perkuliahan mahasiswa secara realtime di ruang kelas.
- **Kecerdasan Buatan Lokal (Ollama `qwen2.5:7b`)**: Menggunakan model *large language model* (LLM) lokal on-premise tanpa API eksternal/Gemini. Shion memiliki persona komunikatif yang ramah, santai, ringkas, dan solutif dalam melayani kebutuhan akademik.
=======
8. [Fitur Informasi Dosen & Notifikasi Mengajar](#8-fitur-informasi-dosen--notifikasi-mengajar)
9. [Fitur Monitoring untuk Orang Tua (Ortu)](#9-fitur-monitoring-untuk-orang-tua-ortu)
10. [Sistem AI NLP & Navigasi Menu Interaktif](#10-sistem-ai-nlp--navigasi-menu-interaktif)
11. [Tabel Ringkasan Perintah (Cheat Sheet)](#11-tabel-ringkasan-perintah-cheat-sheet)

---

## 1. Tentang Sistem

**Bot Academic Assistant S1 Kecerdasan Artifisial** adalah asisten cerdas WhatsApp yang terintegrasi langsung dengan database PostgreSQL (`absensi_KA`), perangkat pemindai Tap RFID IoT, serta kecerdasan buatan (NLP & Google Gemini AI).

Sistem ini bertindak sebagai asisten operasional akademik otomatis di dalam grup kelas, mencakup:
- Pengingat perkuliahan & tugas otomatis bertingkat.
- Rekapitulasi presensi perkuliahan dari Tap RFID dan ekspor berkas Excel (.xlsx) otomatis.
- Manajemen penanggung jawab mata kuliah (PJ), jadwal kelas pengganti, dan administrasi akademik mandiri.
>>>>>>> origin/final_asli_coy

---

## 2. Hierarki Hak Akses & Peran Pengguna

<<<<<<< HEAD
Sistem membaca identitas dan hak akses secara otomatis berdasarkan nomor WhatsApp pengirim yang dicocokkan dengan database PostgreSQL:

```
┌────────────────────────────────────────────────────────┐
│             SUPER ADMIN / TEKNISI SISTEM               │ (Tabel: admin)
=======
Sistem membedakan akses dan perintah berdasarkan nomor WhatsApp pengirim:

```
┌────────────────────────────────────────────────────────┐
│                      SUPER ADMIN                       │ (Tabel: admin)
>>>>>>> origin/final_asli_coy
├────────────────────────────────────────────────────────┤
│                     ADMIN ANGKATAN                     │ (Tabel: admin_angkatan)
├────────────────────────────────────────────────────────┤
│                         DOSEN                          │ (Tabel: dosen)
├────────────────────────────────────────────────────────┤
│              PENANGGUNG JAWAB (PJ) MATKUL              │ (Tabel: pj)
├────────────────────────────────────────────────────────┤
│                   MAHASISWA KELAS                      │ (Tabel: mahasiswa)
├────────────────────────────────────────────────────────┤
│                 ORANG TUA WALI (ORTU)                  │ (Tabel: ortu)
└────────────────────────────────────────────────────────┘
```

<<<<<<< HEAD
1. **Super Admin / Teknisi Sistem** (Tabel `admin`):
   - Bertindak sebagai pengelola teknis server, database, pemeliharaan bot, dan helpdesk utama sistem.
   - Memiliki izin penuh CUD (*Create, Update, Delete*) data perkuliahan di manapun (grup maupun chat pribadi/DM).
   - Mengelola master data dosen, admin angkatan, dan relasi kelas.
   - **Tim Teknisi & Super Admin Terdaftar:**
     1. **Yoga Candra Putra** (Admin Utama & Teknisi) ➔ `Wa.me/6282258756166` (`082258756166`)
     2. **BIBIKA FIRMANSYAH** ➔ `Wa.me/62895633142418` (`0895633142418`)
     3. **SAIFUR ROFI'I** ➔ `Wa.me/6285713814925` (`085713814925`)
     4. **DIKA AHMAD SAPUTRA** ➔ `Wa.me/6281234205845` (`081234205845`)
     5. **Mutia Alma Sovia** ➔ `Wa.me/6285196293827` (`085196293827`)
     6. **Muhammad Ibnu Reza** ➔ `Wa.me/6289698926555` (`089698926555`)
2. **Admin Angkatan** (Tabel `admin_angkatan`):
   - Mengelola grup kelas dalam naungan angkatannya (misal: Angkatan 2026).
   - Memiliki kuota default maksimal **3 grup aktif**.
   - Berhak melakukan `set kelas` dan `unset kelas` khusus untuk kelas angkatannya.
   - Hak kelola CUD berlaku **hanya di dalam grup kelas**.
3. **Dosen** (Tabel `dosen`):
   - Menerima reminder jadwal mengajar pribadi (H-0 / 2 jam sebelum kelas).
   - Menerima konfirmasi interaktif kesediaan mengajar harian via DM bot.
   - Dapat meminta rekap kehadiran kapan saja via DM, dan bot otomatis mengirimkan berkas **Excel (.xlsx)** resmi rekapitulasi semester.
   - Berhak melakukan CUD jadwal dan tugas baik di grup maupun DM.
4. **Penanggung Jawab (PJ) Mata Kuliah** (Tabel `pj`):
   - Mahasiswa yang bertugas mengelola jadwal sementara, tugas, dan koordinasi dosen untuk mata kuliah terkait.
   - Hak kelola CUD berlaku **di dalam grup kelas**.
5. **Mahasiswa** (Tabel `mahasiswa`):
   - Melihat jadwal kuliah, jadwal sementara, deadline tugas, dan kontak PJ/Dosen.
   - Melihat kartu absensi pribadi (total kehadiran & riwayat sesi) via DM ke bot.
6. **Orang Tua Wali (Ortu)** (Tabel `ortu`):
   - Mengirim pesan pribadi (DM) ke bot untuk memantau ringkasan kehadiran kuliah dan kedisiplinan anaknya secara transparan.

> 🔒 **Fitur Proteksi Keamanan Grup (Auto-Leave):**
> Shion dilengkapi fitur audit otomatis (`auditAllGroups`). Bot hanya diizinkan berada di grup yang memiliki minimal **1 Super Admin / Admin Angkatan** terdaftar. Jika bot dimasukkan ke grup luar tanpa admin resmi, bot akan memberikan pesan peringatan dan keluar secara otomatis.
=======
1. **Super Admin**:
   - Memiliki kontrol penuh atas seluruh grup, data dosen, admin angkatan, dan database.
2. **Admin Angkatan**:
   - Mengelola grup kelas dalam angkatannya (kuota default maksimal 3 grup aktif per angkatan).
   - Berhak menjalankan `set kelas` dan `unset kelas` khusus angkatannya.
3. **Dosen**:
   - Menerima reminder otomatis jadwal mengajar ke chat pribadi.
   - Dapat meminta rekap kehadiran di grup/DM dan bot otomatis mengirimkan file **Excel (.xlsx)** resmi rekapitulasi seluruh pertemuan.
4. **Penanggung Jawab (PJ) Mata Kuliah**:
   - Mahasiswa yang ditunjuk mengelola jadwal, jadwal sementara, dan tugas untuk mata kuliah terkait.
5. **Mahasiswa**:
   - Melihat jadwal, tugas, rekap absensi, dan data dosen pengampu.
6. **Orang Tua (Ortu)**:
   - Dapat mengirim pesan pribadi ke bot untuk memantau rekap absensi dan kehadiran kuliah anaknya secara transparan.
>>>>>>> origin/final_asli_coy

---

## 3. Panduan Inisialisasi & Setup Grup Kelas

### A. Menghubungkan Grup WhatsApp ke Kelas (`set kelas`)
<<<<<<< HEAD
Saat bot baru dimasukkan ke dalam grup kelas:
1. Pastikan minimal ada 1 akun **Super Admin**, **Dosen**, atau **Admin Angkatan** di dalam grup.
2. Di dalam grup, ketik perintah:
=======
Saat bot baru saja dimasukkan ke dalam grup kelas, bot belum mengetahui jadwal kelas mana yang harus ditampilkan.

**Langkah aktivasi:**
1. Masukkan akun Bot ke dalam grup WhatsApp kelas yang dituju.
2. Pastikan pengirim adalah **Super Admin**, **Dosen**, atau **Admin Angkatan**.
3. Di dalam grup, ketik perintah:
>>>>>>> origin/final_asli_coy
   ```
   set kelas <nama_kelas>
   ```
   **Contoh:**
   - `set kelas 2026A`
   - `set kelas 2026B`
   - `set kelas 2026C`
   - `set kelas 2025A`
<<<<<<< HEAD
3. Shion akan memvalidasi kuota dan nama angkatan (untuk Admin Angkatan), lalu menghubungkan grup ke kelas tersebut. Seluruh jadwal, data mahasiswa, dan PJ langsung aktif di grup. Jika nama kelas belum terdaftar, bot akan otomatis mendaftarkannya ke database.

### B. Melepas Hubungan Grup (`unset kelas`)
=======
4. Bot akan mengonfirmasi bahwa grup berhasil dihubungkan ke kelas tersebut. Semua jadwal, data mahasiswa, dan PJ langsung aktif di grup.

### B. Melepas / Mengganti Kelas Grup (`unset kelas`)
>>>>>>> origin/final_asli_coy
Jika memasuki semester baru atau ingin memindahkan bot ke grup lain:
```
unset kelas
```
<<<<<<< HEAD
_atau:_
```
reset kelas
```
_atau:_
```
lepas kelas
```
> *Catatan: Perintah ini memutus relasi grup dan mengembalikan slot kuota grup pada Admin Angkatan terkait.*
=======
_atau_
```
reset kelas
```
_Catatan: Perintah ini mengembalikan kuota slot grup pada Admin Angkatan terkait._
>>>>>>> origin/final_asli_coy

---

## 4. Fitur Jadwal Kuliah & Jadwal Pengganti

### A. Melihat Jadwal Kuliah
<<<<<<< HEAD
Perintah dapat diketik langsung atau menggunakan bahasa santai harian:

| Perintah | Fungsi | Contoh |
| :--- | :--- | :--- |
| `!jadwal` atau `jadwal` | Menampilkan jadwal kuliah sepekan penuh untuk kelas ini | `!jadwal` |
| `!jadwal [nama_kelas]` | Menampilkan jadwal kelas spesifik | `!jadwal 2026A` |
| `!jadwalb` | Jadwal perkuliahan esok hari | `!jadwalb` |
| `!jadwalujian [quiz\|uts\|uas\|praktikum]` | Agenda ujian khusus | `!jadwalujian uts` |
| `!ringkas [hari/pekan]` | Ringkasan jadwal format teks padat | `!ringkas pekan` |
| `!cari jadwal [kata kunci]` | Cari matkul, dosen, jam, atau ruangan | `!cari jadwal basis data` |
| `!listmatkul` | Daftar seluruh mata kuliah terdaftar di kelas ini | `!listmatkul` |

> 💬 **Dukungan Bahasa Alami (Ollama Qwen):**
> Anda dapat bertanya secara bebas:
> - *"Besok ada kelas apa aja?"*
> - *"Spill jadwal hari ini dong"*
> - *"Hari rabu kuliah apa woi?"*

### B. Modul Jadwal Sementara (Make-Up Class / Kelas Pengganti)
Digunakan saat dosen berhalangan hadir atau ada perubahan jam kuliah yang berlaku pada minggu berjalan:

| Perintah | Deskripsi | Hak Akses |
| :--- | :--- | :--- |
| `!jadwalsementara` | Melihat daftar kelas pengganti aktif minggu ini | Semua Anggota |
| `tambah jadwal sementara ...` | Menambahkan jadwal kelas pengganti | Admin / PJ / Dosen |
| `edit jadwal sementara ...` | Mengubah jadwal pengganti yang sudah dibuat | Admin / PJ / Dosen |
| `hapus jadwal sementara ...` | Membatalkan / menghapus jadwal pengganti | Admin / PJ / Dosen |
=======
Bot memahami perintah teks langsung maupun bahasa percakapan sehari-hari:

| Perintah | Deskripsi | Contoh |
| :--- | :--- | :--- |
| `!jadwal` atau `jadwal` | Menampilkan jadwal kuliah sepekan penuh untuk kelas ini | `!jadwal` |
| `!jadwal [kelas]` | Menampilkan jadwal kelas spesifik | `!jadwal 2026A` |
| `!jadwalb` | Menampilkan jadwal kuliah esok hari | `!jadwalb` |
| `!ringkas [hari/pekan]` | Ringkasan jadwal format teks padat | `!ringkas pekan` |
| `!cari jadwal [kata]` | Mencari matkul, hari, atau jam spesifik | `!cari jadwal basis data` |
| `!listmatkul` | Daftar seluruh mata kuliah di kelas ini | `!listmatkul` |

> 💬 **Dukungan Bahasa Alami (AI):**
> Anda juga bisa bertanya langsung secara santai:
> - _"Besok ada kelas apa aja?"_
> - _"Jadwal kuliah hari rabu apa woi?"_
> - _"Spill jadwal hari ini dong"_

### B. Modul Jadwal Sementara (Kelas Pengganti / Make-Up Class)
Digunakan jika dosen mengganti jadwal atau mengadakan kelas pengganti:

| Perintah | Deskripsi | Hak Akses |
| :--- | :--- | :--- |
| `!jadwalsementara` | Melihat daftar jadwal pengganti aktif minggu ini | Semua Anggota |
| `tambah jadwal sementara` | Menambahkan jadwal kuliah pengganti | Admin / PJ / Dosen |
| `edit jadwal sementara` | Mengubah detail kelas pengganti | Admin / PJ / Dosen |
| `hapus jadwal sementara` | Membatalkan jadwal pengganti | Admin / PJ / Dosen |
>>>>>>> origin/final_asli_coy

---

## 5. Fitur Manajemen Tugas & Deadline

<<<<<<< HEAD
Shion memiliki modul pemantau tugas otomatis yang berjalan setiap menit via Background Cron.

### A. Jenjang Pengingat Tugas Otomatis
Sistem mengirimkan notifikasi pengingat ke grup kelas pada jenjang waktu:
- **H-3 (3 Hari sebelum deadline)**
- **H-2 (2 Hari sebelum deadline)**
- **H-1 (1 Hari sebelum deadline)**
- **6 Jam sebelum deadline**
- **3 Jam sebelum deadline**
- **2 Jam sebelum deadline**
- **1 Jam sebelum deadline**
- **30 Menit sebelum deadline**

> 🧹 **Auto-Cleanup / Auto-Delete:**
> Tugas yang sudah melewati batas deadline (> 1 menit) akan otomatis dibersihkan oleh cron dari daftar tugas aktif agar database selalu terorganisir.

### B. Melihat Tugas
- `!tugaslist` : Daftar seluruh tugas aktif yang belum selesai.
- `!tugasminggu` : Tugas dengan deadline pada minggu ini.
- `!tugasbesok` : Tugas kritis yang harus dikumpulkan besok hari.
- `!tugaslewat` : Tugas yang telah melewati deadline.
- `!arsiplist` : Riwayat tugas yang telah selesai diarsipkan.

### C. Menambah & Mengelola Tugas
- **Tambah Tugas Baru:**
  ```
  Tambah tugas [Nama Matkul], Judul: [Judul Tugas], Deadline: [Hari/Tanggal Jam]
  ```
  _Contoh:_ `Tambah tugas Machine Learning, Judul: Laporan Modul 2, Deadline: Jumat 23:59`
- **Menandai Selesai:** `selesai tugas [Nomor]` atau `done tugas [Nomor]` atau `!selesai`
- **Mengedit Tugas:** `edit tugas [Nomor]`
- **Menghapus Tugas:** `hapus tugas [Nomor]` atau `!hapus` (menghapus tugas aktif paling atas)
=======
Bot dilengkapi sistem pengingat (reminder) otomatis berjenjang yang aktif memantau tugas: **H-3, H-2, H-1, 6 Jam, 3 Jam, 2 Jam, 1 Jam, dan 30 Menit** sebelum tenggat waktu.

### A. Melihat Daftar Tugas
- `!tugaslist` : Menampilkan seluruh tugas yang masih aktif.
- `!tugasminggu` : Tugas yang memiliki deadline dalam minggu ini.
- `!tugasbesok` : Tugas kritis yang harus dikumpulkan besok.
- `!tugaslewat` : Tugas yang sudah melewati tenggat waktu.
- `!arsiplist` : Riwayat tugas yang telah selesai/diarsipkan.

### B. Menambah Tugas Baru
Format perintah (Bisa menggunakan bahasa alami atau format baku):
```
Tambah tugas [Nama Matkul], Judul: [Nama Tugas], Deadline: [Hari/Tanggal Jam]
```
**Contoh:**
> `Tambah tugas Pemrograman Berorientasi Objek, Judul: Praktikum Modul 3, Deadline: Jumat 23:59`

### C. Mengelola Tugas (PJ & Admin)
- Menandai Selesai: `selesai tugas [Nomor]` atau `done tugas [Nomor]`
- Mengedit Tugas: `edit tugas [Nomor]`
- Menghapus Tugas: `hapus tugas [Nomor]`
>>>>>>> origin/final_asli_coy

---

## 6. Fitur Presensi RFID IoT & Rekapitulasi Excel

<<<<<<< HEAD
Ruang kelas terintegrasi dengan perangkat pemindai RFID IoT yang langsung mencatat log tap mahasiswa ke database PostgreSQL (`log_absensi`).

### A. Cek Rekap Kehadiran di Grup Kelas
Ketik di dalam grup:
=======
Setiap ruang kuliah terhubung dengan pemindai kartu RFID IoT yang langsung mencatat log kehadiran mahasiswa ke database.

### A. Cek Rekap Kehadiran di Grup
Ketik perintah berikut di grup:
>>>>>>> origin/final_asli_coy
```
!absensi
```
_atau:_
```
!absensi [Nama Matkul]
```
<<<<<<< HEAD
Bot Shion akan menampilkan:
1. Status sesi perkuliahan aktif (Mata kuliah, Dosen, Jam, Ruangan).
2. Daftar mahasiswa **Hadir Tepat Waktu** (beserta jam tap).
3. Daftar mahasiswa **Hadir Terlambat** (melebihi toleransi keterlambatan).
4. Daftar mahasiswa **Belum Hadir / Alpha**.
5. Persentase kehadiran kelas pada sesi tersebut.

### B. Fitur Eksklusif Dosen: Ekspor Otomatis Berkas Excel (.xlsx)
Jika Dosen Pengampu mengirim pesan pribadi (DM) ke Shion menanyakan absensi (misal: `"rekap absensi"` atau `"absensi 2026A"`):
1. Bot memverifikasi nomor HP pengirim di tabel `dosen`.
2. Bot merangkum laporan kehadiran sesi terkini di chat.
3. **Bot langsung men-generate dokumen Microsoft Excel (.xlsx)** resmi rekapitulasi presensi lengkap seluruh pertemuan semester dan mengirimkannya langsung ke obrolan WhatsApp dosen!
   - Berkas mencakup: Nama, NIM, seluruh kolom tanggal pertemuan semester, status kehadiran per sesi, dan persentase kehadiran total.
=======
**Contoh:** `!absensi Aljabar Matriks`

Bot akan menampilkan:
1. Daftar mahasiswa yang **Hadir** (beserta jam tap kartu).
2. Daftar mahasiswa yang **Belum Hadir / Alpa**.
3. Persentase kehadiran kelas pada sesi tersebut.

### B. Fitur Otomatis untuk Dosen (Download File Excel)
Jika **Dosen Pengampu** menanyakan absensi matkulnya (misal: `"rekap absensi kelas ini"`):
1. Bot memverifikasi nomor dosen pengampu.
2. Bot merangkum status kehadiran sesi hari ini di chat.
3. **Bot secara otomatis men-generate dan mengirimkan dokumen `.xlsx` (Microsoft Excel)** rekapitulasi kehadiran lengkap seluruh pertemuan langsung ke obrolan WhatsApp!
>>>>>>> origin/final_asli_coy

---

## 7. Fitur Penanggung Jawab (PJ) Mata Kuliah

<<<<<<< HEAD
Memudahkan mahasiswa dan dosen menghubungi perwakilan mahasiswa di setiap mata kuliah.

### A. Melihat Daftar PJ
- `list pj` atau `!pjall` : Menampilkan seluruh daftar PJ di kelas beserta kontak WhatsApp dan mata kuliah yang diampu.
- `!pj [kelas] [nama]` : Mencari kontak dan mata kuliah yang dipegang PJ tertentu.
- `!pjsaya` : Menampilkan daftar mata kuliah yang dipegang oleh nomor pengirim sendiri.
- `!pjkelas` : Pembagian data PJ di kelas saat ini.

### B. Kelola PJ (Admin & PJ)
=======
Setiap mata kuliah memiliki PJ dari kalangan mahasiswa untuk memudahkan koordinasi dengan dosen.

### A. Melihat Daftar PJ
- `list pj` atau `!pjall` : Menampilkan seluruh daftar PJ di kelas beserta kontak WhatsApp dan jadwal kuliah terkait.
- `!pj [kelas] [nama]` : Mencari kontak dan mata kuliah yang dipegang PJ tertentu.
- `!pjsaya` : Menampilkan daftar mata kuliah yang dipegang oleh nomor pengirim.

### B. Menambah / Mengubah PJ (Admin)
>>>>>>> origin/final_asli_coy
- **Tambah PJ:**
  ```
  Tambah PJ [Nama Mahasiswa] Matkul [Nama Matkul] WA [Nomor HP]
  ```
<<<<<<< HEAD
  _Contoh:_ `Tambah PJ Gustav Matkul Deep Learning WA 081234567890`
=======
  _Contoh:_ `Tambah PJ Azka Rizrayanda Firdaus Matkul Aljabar Matriks WA 081391958852`
>>>>>>> origin/final_asli_coy
- **Edit PJ:** `Edit PJ [Nomor Urut], Nama [Nama Baru], WA [Nomor Baru]`
- **Hapus PJ:** `Hapus PJ [Nomor Urut]`

---

<<<<<<< HEAD
## 8. Fitur Informasi Dosen & Notifikasi Interaktif Mengajar

### A. Melihat Informasi Dosen
- `!dosenall` : Database seluruh dosen pengampu dan jadwal mengajarnya.
- `!dosenbesok [Nama Dosen]` : Cek apakah dosen tertentu memiliki jadwal mengajar besok (Contoh: `!dosenbesok Bu Elly`).
- `!dosenkelas` : Menampilkan daftar dosen pengajar di kelas saat ini.

### B. Reminder Mengajar & Alur Interaktif Dosen
Sistem cron memonitor jadwal perkuliahan secara otomatis dengan tahapan interaksi:
1. **Pengingat H-0 (2 Jam Sebelum Kelas Dimulai):** Pesan pengingat dikirim serentak ke grup kelas dan japri ke WhatsApp Dosen pengampu.
2. **Konfirmasi Kesediaan Mengajar Harian:** Shion menanyakan kesediaan mengajar kepada Dosen di chat pribadi secara sopan.
   - **Jika Dosen Membalas 'Hadir' atau 'Masuk':** Shion langsung meneruskan pengumuman ke grup kelas bahwa perkuliahan siap dimulai tepat waktu.
   - **Jika Dosen Membalas 'Tidak' atau 'Absen':** Shion menawarkan opsi lanjutan kepada dosen:
     - Jika Dosen mengetik 'PJ': Shion mengumumkan ke grup bahwa dosen berhalangan dan menginstruksikan PJ Matkul untuk berkoordinasi.
     - Jika Dosen mengetik jadwal baru (contoh: 'Selasa jam 10 di Lab 2'): Shion otomatis mendaftarkan jadwal khusus dan mengumumkan jadwal pengganti ke grup kelas!

> 📑 **Simulasi Interaksi WhatsApp — Konfirmasi Kesediaan Mengajar Interaktif Dosen:**
> ```text
> Shion : Selamat pagi Bapak/Ibu Dosen. Hari ini terjadwal perkuliahan Deep Learning (08:00 WIB) di Lab AI 301. Apakah berkenan hadir?
> Dosen : Tidak
> Shion : Baik Bapak/Ibu. Apakah ingin melimpahkan koordinasi ke PJ Matkul (balas 'PJ') atau menjadwalkan kuliah pengganti langsung (contoh: 'Selasa jam 10 di Lab 2')?
> Dosen : Selasa jam 10 di Lab 2
> Shion : ☑ Siap, jadwal pengganti berhasil dicatat dan diumumkan ke grup kelas 2026A!
> ```

---

## 9. Fitur Monitoring Presensi untuk Orang Tua (Ortu)

Orang tua/wali yang nomor WhatsApp-nya didaftarkan pada tabel `ortu` dapat memantau kehadiran kuliah anaknya tanpa perlu masuk ke grup kelas mahasiswa.

**Cara Penggunaan:**
1. Orang tua mengirim chat pribadi (DM) ke nomor WhatsApp Shion.
2. Ketik perintah:
=======
## 8. Fitur Informasi Dosen & Notifikasi Mengajar

### A. Melihat Kontak & Jadwal Dosen
- `!dosenall` : Database seluruh dosen pengampu dan jadwal mengajarnya.
- `!dosenbesok [Nama Dosen]` : Cek apakah dosen tertentu memiliki jadwal mengajar besok (Contoh: `!dosenbesok bu elly`).
- `!dosenkelas` : Menampilkan daftar dosen pengampu di kelas saat ini.

### B. Reminder Mengajar Otomatis
Sistem cron bot secara otomatis mengirimkan pesan pengingat langsung ke nomor WhatsApp pribadi dosen:
- **Reminder H-1 (Malam Hari):** Menginformasikan jadwal kuliah esok hari, nama kelas, jam, dan ruangan.
- **Reminder Hari H (Pagi / Sebelum Kuliah):** Mengingatkan persiapan kelas dan presensi RFID mahasiswa.

---

## 9. Fitur Monitoring untuk Orang Tua (Ortu)

Orang tua mahasiswa yang nomor WhatsApp-nya didaftarkan di tabel `ortu` dapat memantau kedisiplinan dan absensi anaknya.

**Cara Penggunaan:**
1. Orang tua mengirim chat pribadi (DM) ke nomor WhatsApp Bot.
2. Ketik:
>>>>>>> origin/final_asli_coy
   ```
   absensi anak saya
   ```
   _atau:_
   ```
   cek kehadiran
   ```
<<<<<<< HEAD
3. Bot otomatis mencocokkan nomor orang tua dengan data mahasiswa terkait di database, lalu memberikan laporan:
   - Nama Orang Tua/Wali & Nama Mahasiswa.
   - NIM & Kelas Mahasiswa.
   - Total akumulasi kehadiran satu semester (Hadir tepat waktu & Terlambat).
   - 5 riwayat sesi perkuliahan terakhir yang dihadiri (Mata kuliah, Tanggal, Jam Tap RFID, Status Kehadiran).

---

## 10. Sistem AI NLP Ollama Qwen & Navigasi Menu Interaktif

### A. Menu Interaktif (`!menu`)
Ketik `!menu` atau `menu` untuk membuka dasbor navigasi interaktif:
=======
3. Bot otomatis mengenali data mahasiswa terkait berdasarkan nomor orang tua yang terdaftar, lalu membalas rincian:
   - Nama & NIM Mahasiswa.
   - Total sesi kuliah yang dihadiri (Tap RFID).
   - Riwayat kehadiran terbaru per mata kuliah.

---

## 10. Sistem AI NLP & Navigasi Menu Interaktif

### A. Menu Interaktif (`!menu`)
Ketik `!menu` atau `menu` di grup untuk membuka navigasi interaktif berbasis teks:
>>>>>>> origin/final_asli_coy

```
🧭 KATEGORI MENU UTAMA BOT
━━━━━━━━━━━━━━━━━━━━━━━━
📅 jadwal          ➜ Jadwal Kuliah & Ujian
⏳ jadwalsementara ➜ Jadwal Sementara / Pengganti
📊 absensi         ➜ Rekapitulasi Absensi RFID
📝 tugas           ➜ Manajemen Tugas & PR
👤 pj              ➜ Penanggung Jawab (PJ) Matkul
<<<<<<< HEAD
🧑🏫 dosen           ➜ Informasi & Jadwal Dosen
=======
🧑‍🏫 dosen           ➜ Informasi & Jadwal Dosen
>>>>>>> origin/final_asli_coy
🛠️ admin           ➜ Panel Perintah Manajemen Admin
━━━━━━━━━━━━━━━━━━━━━━━━
Balas pesan dengan nama kategori untuk melihat rincian perintah.
```

<<<<<<< HEAD
**Kontrol Navigasi:**
- Balas `back` untuk kembali ke menu utama.
- Balas `out` untuk keluar dan mengakhiri sesi navigasi.
- Ketik `!bantuan` atau `!tutorial` untuk membuka panduan langkah demi langkah.

### B. Mode Chat Bebas AI (Ollama `qwen2.5:7b`)
Jika pesan yang dikirim bukan merupakan format perintah baku, sistem akan memproses maksud teks menggunakan model lokal **Ollama `qwen2.5:7b`**:
- **Ekstraksi Perintah Fleksibel:** Pesan santai seperti *"ada pr apa aja woi"* otomatis diekstrak menjadi `tugas.lihat`.
- **Persona Shion:** Teman ngobrol WhatsApp kampus yang santai, ringkas (1-2 kalimat), tidak bertele-tele, dan selalu siap membantu kebutuhan akademik.

---

## 11. Kontak Teknisi & Bantuan Sistem (Tabel Admin)

Jika terjadi kendala server, bot offline, pemindahan grup, atau pendaftaran nomor baru (Dosen/Ortu/Admin), pengguna dapat menghubungi **Tim Teknisi Sistem & Super Admin**.

Ketik perintah berikut di chat untuk melihat daftar kontak teknisi aktif langsung dari bot:
```
admin
```
_atau:_
```
list admin
```

### 👑 Super Admin / Teknisi Sistem:
1. **Yoga Candra Putra**
   📱 WA: [Wa.me/6282258756166](https://wa.me/6282258756166) (`082258756166`)
2. **BIBIKA FIRMANSYAH**
   📱 WA: [Wa.me/62895633142418](https://wa.me/62895633142418) (`0895633142418`)
3. **SAIFUR ROFI'I**
   📱 WA: [Wa.me/6285713814925](https://wa.me/6285713814925) (`085713814925`)
4. **DIKA AHMAD SAPUTRA**
   📱 WA: [Wa.me/6281234205845](https://wa.me/6281234205845) (`081234205845`)
5. **Mutia Alma Sovia**
   📱 WA: [Wa.me/6285196293827](https://wa.me/6285196293827) (`085196293827`)
6. **Muhammad Ibnu Reza**
   📱 WA: [Wa.me/6289698926555](https://wa.me/6289698926555) (`089698926555`)

---

## 12. Tabel Ringkasan Perintah (Cheat Sheet)

| Perintah | Deskripsi Singkat | Izin Akses |
| :--- | :--- | :--- |
| `admin` / `list admin` | Menampilkan daftar nomor kontak teknisi & super admin | Semua |
| `set kelas <nama_kelas>` | Menghubungkan grup WhatsApp ke database kelas | Super Admin / Admin Angkatan / Dosen |
| `unset kelas` / `reset kelas` | Melepaskan relasi grup dan mengembalikan slot kuota | Super Admin / Admin Angkatan / Dosen |
| `!menu` | Menampilkan dasbor kategori menu bot | Semua |
| `!bantuan` / `!tutorial` | Panduan interaktif bertahap penggunaan bot | Semua |
| `!jadwal` | Jadwal kuliah lengkap 1 pekan | Mahasiswa / Umum |
| `!jadwalb` | Jadwal perkuliahan esok hari | Mahasiswa / Umum |
| `!jadwalsementara` | Cek jadwal kelas pengganti aktif minggu ini | Mahasiswa / Umum |
| `tambah jadwal sementara ...` | Menambahkan jadwal kelas pengganti baru | Admin / PJ / Dosen |
| `!tugaslist` | Menampilkan seluruh tugas dan deadline aktif | Mahasiswa / Umum |
| `tambah tugas ...` | Menambah tugas baru ke sistem | Admin / PJ / Dosen |
| `selesai tugas <no>` | Menandai tugas telah selesai dikerjakan | Admin / PJ / Dosen |
| `!absensi` | Menampilkan rekap kehadiran Tap RFID kelas sesi hari ini | Mahasiswa / Dosen |
| `absensi` *(di DM Dosen)* | Rekap sesi + **kirim file Excel (.xlsx)** rekapitulasi semester | Dosen Resmi |
| `absensi anak saya` *(di DM)* | Laporan riwayat & total kehadiran kuliah anak | Orang Tua / Wali |
| `list pj` / `!pjall` | Menampilkan seluruh penanggung jawab matkul di kelas | Mahasiswa / Umum |
| `!dosenbesok <nama>` | Cek jadwal mengajar dosen tertentu besok hari | Mahasiswa / Umum |
| `tagall` / `totag <pesan>` | Mention seluruh anggota grup untuk pengumuman penting | Pengurus / Anggota |

---

**© 2026 Tim Pengembang Akademik & IT S1 Kecerdasan Artifisial - Universitas Negeri Surabaya**
=======
**Navigasi:**
- Balas `back` untuk kembali ke daftar menu.
- Balas `out` untuk keluar dan menutup sesi menu.

### B. Mode Tanya Bebas (AI Fallback)
Jika pesan tidak cocok dengan format perintah di atas, sistem akan memproses maksud pertanyaan menggunakan NLP cerdas dan Google Gemini AI untuk memberikan respon yang ramah dan relevan dengan topik akademik kampus.

---

## 11. Tabel Ringkasan Perintah (Cheat Sheet)

| Perintah | Fungsi | Target Pengguna |
| :--- | :--- | :--- |
| `set kelas <nama_kelas>` | Menghubungkan grup WhatsApp ke kelas database | Super Admin / Admin Angkatan / Dosen |
| `unset kelas` | Melepas relasi grup dari kelas | Super Admin / Admin Angkatan / Dosen |
| `!menu` | Menampilkan dashboard menu utama bot | Semua |
| `!bantuan` | Menampilkan tutorial lengkap bot | Semua |
| `!jadwal` | Jadwal kuliah lengkap satu pekan | Mahasiswa / Umum |
| `!jadwalb` | Jadwal kuliah esok hari | Mahasiswa / Umum |
| `!jadwalsementara` | Cek kelas pengganti / kompensasi minggu ini | Mahasiswa / Umum |
| `!tugaslist` | Daftar tugas dan deadline aktif | Mahasiswa / Umum |
| `tambah tugas ...` | Menambah tugas baru ke sistem | PJ / Admin / Dosen |
| `!absensi` | Rekap kehadiran RFID sesi terkini | Mahasiswa / Dosen |
| `list pj` | Menampilkan seluruh penanggung jawab matkul | Mahasiswa / Umum |
| `!dosenbesok [nama]` | Cek jadwal mengajar dosen besok | Mahasiswa / Umum |
| `!ringkas [hari]` | Ringkasan teks padat jadwal | Mahasiswa / Umum |
| `!auditlog` | Memeriksa riwayat log perubahan data | Super Admin |

---

**© 2026 Tim Akademik & IT S1 Kecerdasan Artifisial - Universitas Negeri Surabaya**
>>>>>>> origin/final_asli_coy
