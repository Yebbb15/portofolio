# Portofolio Abiyyu Daib Rizqullah

Website statis dengan HTML, CSS, dan JavaScript. Foto, CV, font, serta ilustrasi 3D tersimpan di proyek ini. Nama proyek, kategori, teknologi, dan sertifikat dapat diubah tanpa menyunting desain.

## Buka di komputer

Ekstrak ZIP, lalu buka `public/index.html` di browser. Untuk melihatnya melalui server lokal, jalankan perintah berikut dari folder yang berisi `vercel.json`.

```sh
python -m http.server 8000 --directory public
```

Buka `http://localhost:8000`. Di Windows, perintah `py -m http.server 8000 --directory public` juga dapat digunakan.

## Deploy ke Vercel

1. Masukkan isi folder hasil ekstraksi ke repositori GitHub milikmu. Letakkan `vercel.json`, folder `public`, dan README ini di tingkat teratas repositori.
2. Di Vercel, buat **New Project**, lalu impor repositori tersebut.
3. Gunakan **Framework Preset** bernilai **Other**, **Root Directory** pada folder yang memuat `vercel.json`, **Build Command** kosong, dan **Output Directory** bernilai `public`. Folder output telah diatur di `vercel.json`.
4. Pilih **Deploy**, lalu buka alamat yang diberikan Vercel. Setelah itu, perubahan yang di-push ke branch produksi akan memicu deployment berikutnya.

Panduan Vercel tersedia di [Build configuration](https://vercel.com/docs/builds/configure-a-build).

## Tambah proyek

1. Jika memiliki gambar sampul, simpan di `public/assets/art/`. Gunakan nama file sederhana, misalnya `penjualan-toko.webp`.
2. Buka `public/data/projects.js`. Salin satu objek di dalam daftar, lalu ubah nilainya. Pisahkan setiap objek dengan koma.
3. Gunakan `id` unik, huruf kecil, dan tanda hubung. Nama kategori baru langsung muncul pada filter. Tiga objek teratas menjadi proyek pilihan. Seluruh proyek tersedia melalui tombol **Lihat semua proyek**.
4. Untuk menambahkan demo, repositori, atau karya yang sudah dapat diakses pengunjung, isi `url` dengan alamat HTTPS milikmu dan `linkLabel` dengan teks tombol. Hapus kedua kolom tersebut apabila tidak diperlukan.

Gunakan contoh ini untuk menulis proyekmu sendiri.

```js
{
  id: "analisis-penjualan-toko",
  title: "Analisis penjualan toko",
  category: "Data",
  context: "Proyek mandiri",
  year: "2026",
  cover: "assets/art/penjualan-toko.webp",
  summary: "Ringkasan satu kalimat tentang masalah yang dipecahkan.",
  tools: ["Python", "SQL"],
  detail: "Jelaskan sumber data, peranmu, dan hasil yang dapat digunakan.",
  highlights: ["Langkah penting pertama.", "Temuan atau hasil akhir."]
}
```

Kolom `cover` bersifat opsional. Tanpa sampul, website menampilkan ilustrasi bawaan. Setiap detail proyek bisa dibagikan melalui bagian URL `#proyek/id-proyek`.

## Perbarui sertifikasi dan profil

- **Sertifikasi** tersimpan di `public/data/certifications.js`. Setiap entri memuat `title` dan `issuer`. Tambahkan `url` bila memiliki tautan kredensial individual. Jumlah sertifikat dan kelompok penerbit menyesuaikan otomatis.
- **Keahlian, pengalaman, kontak, dan profil** dapat diubah di `public/index.html`.
- **Foto dan CV** berada di `public/assets/abiyyu-daib.webp` dan `public/assets/CV-Abiyyu-Daib-Rizqullah.pdf`. Ganti file dengan nama yang sama untuk memperbaruinya.
- **Demo kedai kopi** di `public/coffee.js` menggunakan transaksi simulasi. Perhitungan omzet, jumlah transaksi, rata-rata belanja, grafik, dan urutan menu berasal dari data yang sama.
- **Tampilan** ada di `public/style.css`. Warna utama terdapat di bagian `:root`. Keterangan lisensi font dan ikon terdapat di folder `licenses/`.
