# 🖥️ IT Self-Service & Help Desk AI Portal

Portal Bantuan IT Mandiri (*Self-Service*) dan Asisten AI Help Desk Virtual cerdas yang dirancang untuk membantu karyawan perusahaan menyelesaikan kendala teknis sehari-hari (jaringan, VPN, perangkat keras, komputer lemot, dan akun) secara cepat, aman, dan efisien.

---

## ✨ Fitur Utama

- **🎨 Modern Light Theme UI/UX:** Tampilan antarmuka bertema terang yang bersih, profesional, berkontras tinggi, dan ramah pengguna.
- **🔍 Pencarian Cerdas & Filter Kategori:**
  - Pencarian *live* dengan pintasan keyboard `Ctrl + K`.
  - Tag pencarian populer (`#VPN Kantor`, `#Lupa Password`, `#Printer Offline`, `#PC Lemot`, `#Wi-Fi`).
  - Tab kategori terstruktur (*Jaringan & Keamanan*, *Sistem & Perangkat*, *Hardware & Printer*, *Akun & Akses*).
- **📋 Panduan Masalah Interaktif (Accordion):** Langkah troubleshooting langkah demi langkah yang dapat dibuka/tutup (*expand/collapse*) agar tampilan tetap rapi.
- **🟢 Status Sistem Real-Time:** Panel pemantauan kesehatan layanan utama perusahaan (VPN Gateway, Email Office 365, Wi-Fi Gedung, Server Database).
- **💬 Floating AI Chat Bubble Widget:** Obrolan asisten virtual melayang di sudut layar yang dapat diakses kapan saja tanpa meninggalkan halaman utama.
- **📸 Multimodal AI Support (Input Gambar/Screenshot):**
  - Mengunggah file gambar/screenshot error secara langsung.
  - Mendukung penempelan tangkapan layar dari clipboard (**Paste `Ctrl + V`**).
  - AI Gemini mampu membaca dan mendiagnosis pesan error atau masalah teknis dari gambar.
- **📞 Jalur Eskalasi Bantuan IT:** Kartu kontak langsung untuk eskalasi ke tim Help Desk (Ekstensi telepon darurat & email tiket).

---

## 🛠️ Teknologi yang Digunakan

### Frontend (`client/`)
- **HTML5 & CSS3:** Vanilla CSS dengan sistem desain modern, variabel warna terang, dan animasi mikro responsif.
- **JavaScript (ES6+):** Logika filter pencarian, SPA modal floating chat, penanganan upload & clipboard paste gambar, dan integrasi API.
- **Marked.js:** Parsing format Markdown pada respon AI.

### Backend (`server/`)
- **Node.js & Express.js:** Server REST API untuk menangani komunikasi chat dan unggahan data multimodal.
- **Google Gen AI SDK (`@google/genai`):** Integrasi model AI Gemini (`gemini-3.5-flash-lite`).
- **Multer & Cors:** Penanganan multipart file upload dan pengamanan CORS origin.
- **Dotenv:** Pengelolaan environment variables (API Key).

---

## 📋 Prasyarat Sistem

Sebelum memulai instalasi, pastikan perangkat Anda telah terpasang:
- **Node.js** (versi 18.x atau yang lebih baru)
- **npm** (Node Package Manager)
- **Google Gemini API Key** (Dapatkan secara gratis melalui [Google AI Studio](https://aistudio.google.com/))
- Browser modern (Google Chrome, Microsoft Edge, Firefox, dll.)

---

## 🚀 Panduan Instalasi & Menjalankan Aplikasi

### 1. Clone atau Buka Direktori Proyek
```bash
cd d:/Project/avpn-hacktiv8
```

---

### 2. Setup & Jalankan Server Backend

1. Buka folder `server`:
   ```bash
   cd server
   ```

2. Pasang seluruh dependensi:
   ```bash
   npm install
   ```

3. Buat atau sesuaikan file konfigurasi environment `.env` di dalam direktori `server/`:
   ```env
   GEMINI_API_KEY=masukkan_api_key_gemini_anda_di_sini
   PORT=3000
   ```

4. Jalankan server:
   ```bash
   npm start
   ```
   Jika berhasil, terminal akan menampilkan pesan:
   ```
   Server ready on http://localhost:3000
   ```

---

### 3. Jalankan Client Frontend

Buka folder `client/` melalui salah satu cara berikut:

- **Cara 1 (Langsung Buka File):**  
  Buka file `client/index.html` langsung menggunakan web browser Anda (klik ganda file `index.html`).

- **Cara 2 (Menggunakan Local Web Server - Direkomendasikan):**  
  Buka terminal baru di root proyek lalu jalankan:
  ```bash
  npx -y serve client -p 8080
  ```
  Kemudian akses `http://localhost:8080` pada browser Anda.

---

## 📖 Panduan Penggunaan

### 1. Menggunakan Panduan Mandiri (Knowledge Base)
1. **Cari Masalah:** Ketikkan kendala Anda pada kolom pencarian di bagian atas atau tekan tombol kombinasi `Ctrl + K`.
2. **Pilih Kategori:** Klik tab kategori yang relevan (*Semua*, *Jaringan*, *Sistem*, *Hardware*, *Akun*).
3. **Baca Solusi:** Klik tombol **"Langkah Penyelesaian Mandiri"** pada kartu masalah untuk membuka panduan langkah perbaikan.

### 2. Berkonsultasi dengan Asisten AI (Floating Chat Bubble)
1. Klik tombol melayang **"Tanya AI"** di sudut kanan bawah layar, atau klik tombol **"Tanya AI Soal Masalah Ini"** yang terdapat pada kartu panduan.
2. Jendela percakapan AI akan terbuka.
3. Ketik pertanyaan atau masalah IT Anda pada kolom input chat, lalu tekan **Enter** atau tombol **Kirim**.

### 3. Mengirimkan Gambar / Screenshot Error ke AI
1. **Cara Upload File:** Klik ikon gambar/galeri pada bagian bawah jendela chat, pilih file screenshot kendala Anda.
2. **Cara Paste Cepat (`Ctrl + V`):** Ambil tangkapan layar layar Anda (`Win + Shift + S` pada Windows atau `Cmd + Shift + 4` pada Mac), buka jendela chat AI, lalu tekan `Ctrl + V`.
3. Thumbnail gambar akan tampil pada preview bar. Anda dapat menambahkan teks penjelasan tambahan sebelum menekan tombol kirim.
4. AI akan menganalisis gambar error dan memberikan rekomendasi solusi perbaikan.

---

## 📁 Struktur Direktori Proyek

```
avpn-hacktiv8/
├── client/                     # Frontend Application
│   ├── assets/                 # Gambar panduan (VPN, PC, Printer, Password)
│   ├── index.html              # Struktur utama portal & widget floating chat
│   ├── style.css               # Desain sistem tema terang (Light theme) & styling UI
│   └── script.js               # Logika filter, accordion, multimodal upload & chat API
├── server/                     # Backend API Service
│   ├── src/
│   │   └── index.js            # Express server & integrasi Google Gemini API
│   ├── .env                    # Konfigurasi API Key (GEMINI_API_KEY)
│   └── package.json            # Daftar dependensi backend Node.js
└── README.md                   # Dokumentasi instalasi dan panduan penggunaan
```

---

## ❓ Troubleshooting Kendala Umum

| Kendala | Penyebab | Solusi |
|---|---|---|
| **"Gagal menghubungi asisten IT Help Desk"** | Server backend belum berjalan atau port 3000 tidak aktif | Pastikan Anda telah menjalankan `npm start` di folder `server` dan server menampilkan `Server ready on http://localhost:3000`. |
| **Pesan error API Gemini / 500** | `GEMINI_API_KEY` pada `.env` belum diisi atau tidak valid | Periksa file `server/.env` dan pastikan API Key Gemini yang dimasukkan sudah benar dan aktif. |
| **Gambar tidak terkirim** | Ukuran file melebihi batas (maksimal 8MB) atau format bukan gambar | Gunakan format gambar umum (PNG, JPG, JPEG, WebP) dengan ukuran di bawah 8MB. |

---

## 👨‍💻 Kontributor & Lisensi

- **Pengembang:** Choirul Anam
- **Lisensi:** ISC License
- **Versi:** 1.0.0
