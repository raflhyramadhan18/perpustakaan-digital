# 📚 Aplikasi Perpustakaan Digital (Studi Kasus Magang)

Aplikasi sederhana untuk manajemen peminjaman buku perpustakaan. Proyek ini dibuat untuk memenuhi tugas tes praktek magang, mencakup **Backend** (Node.js) untuk logika bisnis dan **Frontend** (HTML/JS) untuk antarmuka pengguna.

## 🚀 Fitur Utama

1.  **Peminjaman Buku:** Input User ID dan ISBN Buku untuk meminjam.
2.  **Logika Tanggal Otomatis:** Sistem otomatis menghitung tanggal pengembalian (Jatuh Tempo) selama **14 hari** dari tanggal peminjaman.
3.  **Validasi Konflik (409):** Mencegah peminjaman jika buku sedang dipinjam oleh user lain (Simulasi Database).
4.  **UI Modern:** Menggunakan **SweetAlert2** untuk notifikasi yang interaktif dan responsif (bukan alert bawaan browser).
5.  **Interface Bersih:** Desain CSS modern dengan font Poppins dan tata letak kartu (Card layout).

## 🛠️ Teknologi yang Digunakan

* **Backend:** Node.js, Express.js
* **Frontend:** HTML5, CSS3, Vanilla JavaScript
* **Library Tambahan:**
    * `cors` (Untuk koneksi Frontend-Backend)
    * `sweetalert2` (Untuk Popup Notifikasi)
    * `Google Fonts` (Poppins)

## 📂 Struktur Folder

```text
ujian-magang/
├── image/
│   └── logo.jpg      # Logo/Favicon aplikasi
├── index.html        # Halaman utama aplikasi
├── script.js         # Logika Frontend (Fetch API & SweetAlert)
├── server.js         # Logika Backend (Express & Simulasi DB)
├── style.css         # Styling tampilan
├── package.json      # Daftar dependensi Node.js
└── README.md         # Dokumentasi ini
