# Portofolio Abiyyu Daib Rizqullah

Portofolio profesional berbahasa Indonesia untuk posisi Data Analyst, ITMIS, dan IT Support. Website statis ini menyimpan foto, font, ilustrasi 3D, CV, dan dokumen magang di dalam folder `public`.

## Memperbarui website di Vercel

1. Ekstrak seluruh isi ZIP ke satu folder di komputer.
2. Buka [Yebbb15/portofolio](https://github.com/Yebbb15/portofolio). Gunakan **Add file → Upload files** dan unggah isi hasil ekstraksi ke tingkat teratas repositori. Di sana harus terlihat folder `public/`, `licenses/`, serta file `README.md` dan `vercel.json`.
3. Commit ke branch baru bila ingin meninjau perubahan dengan pull request. Gabungkan revisi ke `main` saat siap menerbitkan. Commit langsung ke `main` juga dapat digunakan.
4. Pada proyek portofolio yang sudah ada di Vercel, periksa **Settings → Git** untuk melihat repositori yang terhubung. Jika `main` merupakan branch produksi, commit tersebut akan memicu deployment. Setelah deployment produksi berstatus **Ready**, buka domain portofoliomu.

Jika mengatur proyek dari awal, gunakan preset **Other**, pilih root yang memuat `vercel.json`, kosongkan Build Command, dan gunakan Output Directory `public`. [Dokumentasi integrasi GitHub](https://vercel.com/docs/git/vercel-for-github).

## Pratinjau lokal

Buka `public/index.html` setelah mengekstrak semua file. Bila Python tersedia, perintah berikut juga dapat dijalankan dari folder yang memuat `vercel.json`.

```sh
python -m http.server 8000 --directory public
```

Buka `http://localhost:8000`. Di Windows, `py` bisa digunakan sebagai pengganti `python`.

## Menambah studi kasus

Buka `public/data/projects.js` dan tambahkan satu objek pada array `PORTFOLIO_PROJECTS`. Berikan `id` unik agar setiap studi kasus memiliki tautan permanen dengan pola `#proyek/id-proyek`. Urutan tiga objek teratas menentukan proyek pilihan. Kategori baru otomatis menjadi pilihan filter.

```js
{
  id: "analisis-penjualan",
  title: "Analisis penjualan",
  category: "Data & BI",
  context: "Proyek mandiri",
  year: "2026",
  summary: "Ringkasan pertanyaan yang dijawab dan luaran proyek.",
  tools: ["SQL", "Python"],
  detail: "Kebutuhan pengguna atau pertanyaan analisis.",
  role: "Kontribusi pribadi dalam proyek.",
  highlights: ["Langkah pengolahan.", "Cara memeriksa hasil."],
  result: "Temuan atau hasil yang dapat dibuktikan."
}
```

Pisahkan objek dengan koma. Untuk sampul khusus, simpan gambar di `public/assets/art/` dan tambahkan properti `cover` dengan nilai seperti `assets/art/nama-gambar.webp`. Tambahkan `url` dan `linkLabel` untuk repositori, demo, atau PDF pendukung. Ilustrasi bawaan akan tampil untuk proyek tanpa berkas sampul.

## Memperbarui informasi

| Konten | Lokasi |
| --- | --- |
| Profil, keahlian, pengalaman, bootcamp, dan kontak | `public/index.html` |
| Proyek, tautan repositori, dan hasil eksperimen riset | `public/data/projects.js` |
| Daftar kelas, penerbit, dan kredensial | `public/data/certifications.js` |
| Foto, CV, dan dokumen magang | `public/assets/` dan `public/assets/dokumen/` |
| Tampilan dan interaksi | `public/style.css` dan `public/app.js` |
| Demo penjualan dengan data simulasi | `public/coffee.js` |

Dalam daftar sertifikasi, `courseUrl` mengarah ke silabus kelas. Gunakan `url` untuk dokumen pribadi atau halaman verifikasi sertifikat. Jumlah kelas dan pengelompokan penerbit akan mengikuti isi daftar.

Grafik deteksi deepfake menggunakan nilai rata-rata tiga eksperimen dari Tabel 3 naskah penelitian. Ilustrasi Bank Sleman menggambarkan alur kerja. PDF yang diletakkan di folder `public` dapat dibuka pengunjung saat website tayang.
