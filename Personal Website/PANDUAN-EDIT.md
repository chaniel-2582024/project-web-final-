# Panduan Edit Website di VS Code

## 1. Buka project
1. Ekstrak ZIP.
2. Buka VS Code, lalu File > Open Folder, pilih folder hasil ekstrak.
3. Kalau muncul "Install recommended extensions", klik Install.

## 2. Lihat hasil saat mengedit
1. Klik kanan `index.html`, pilih **Open with Live Server**.
2. Setiap kamu simpan file (Ctrl + S), browser ikut berubah sendiri.

## 3. Mau ubah apa? Buka file ini
| Yang mau diubah | File |
|---|---|
| Nama, pengantar, tombol halaman utama | `index.html` |
| Biodata, pendidikan, skill, minat, kontak | `about.html` |
| Daftar project (judul, deskripsi, link) | `assets/js/portfolio.js` |
| Cara hitung nilai dan tabel nilai UNAI | `assets/js/grade.js` |
| Aturan validasi form pendaftaran | `assets/js/register.js` |
| Menu atas dan footer (semua halaman) | `assets/js/layout.js` |
| Warna utama dan font | `tailwind.config.js` |
| Foto dan screenshot | folder `assets/images/` |

Nama file gambar yang dipakai: `photo.jpg`, `proj-website.png`, `proj-grade.png`, `proj-bank.png`, `proj-bookstore.png`, `proj-apotek.png`, `proj-polynomial.png`.

## 3b. Mengganti warna
Buka `tailwind.config.js`, ubah kode warna di `colors`. `court` adalah hijau utama.

## 4. Kalau kamu memakai class Tailwind yang baru
Website ini memakai Tailwind yang sudah "dibangun" menjadi satu file CSS. Jadi class baru tidak langsung tampil sebelum file itu dibangun ulang.

Cara sekali pasang:
1. Install Node.js dari nodejs.org (versi LTS).
2. Di VS Code buka Terminal (Ctrl + `), lalu ketik: `npm install`
3. Setiap mau mengedit, jalankan: `npm run watch` dan biarkan terminal terbuka.

Setelah itu, class Tailwind baru langsung ikut tampil. Selesai mengedit, tekan Ctrl + C di terminal.

Kalau cuma mengubah teks, gambar, atau link, langkah nomor 4 tidak perlu.

## 5. Sebelum dikumpulkan
- Jalankan `npm run build` sekali.
- Hapus `PANDUAN-EDIT.md`, folder `.vscode`, dan folder `node_modules` dari ZIP final.
- Nama ZIP: `2582024-ChanielSiregar_FinalProject.zip`
- Pastikan tidak ada tulisan merah di Console browser (F12).
