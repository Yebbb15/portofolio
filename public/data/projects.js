// Satu objek mewakili satu proyek. Urutan di sini sama dengan urutan di website.
// Tiga entri pertama tampil saat pengunjung pertama kali membuka halaman.
window.PORTFOLIO_PROJECTS = [
  {
    id: "dashboard-kedai-kopi",
    title: "Dashboard kedai kopi",
    category: "Data",
    context: "Demo mandiri · Data simulasi",
    year: "2026",
    cover: "assets/art/cover-analytics.webp",
    summary: "Dari catatan kasir ke omzet mingguan dan menu terlaris.",
    tools: ["JavaScript", "Agregasi data", "Visualisasi"],
    detail: "Contoh layanan dashboard penjualan untuk UMKM. Pilih minggu dan urutkan menu untuk melihat apa yang berubah dari catatan transaksi ke ringkasan penjualan.",
    highlights: ["Nama menu diseragamkan sebelum penjualan dihitung.", "Jumlah gelas, omzet, dan transaksi dihitung dari baris transaksi simulasi.", "Peringkat menu dapat dibandingkan berdasarkan jumlah terjual atau omzet."],
    demo: "coffee"
  },
  {
    id: "eksplora",
    title: "Eksplora",
    category: "Aplikasi",
    context: "Rancangan aplikasi mobile",
    year: "2025",
    cover: "assets/art/cover-eksplora.webp",
    summary: "Rancangan asisten wisata untuk menemukan destinasi sesuai lokasi dan minat.",
    tools: ["OpenStreetMap", "Perancangan fitur", "Mobile"],
    detail: "Saya merancang asisten wisata untuk membantu pengguna menemukan destinasi yang sesuai dengan lokasi dan minat, termasuk tempat yang belum banyak terekspos.",
    highlights: ["Menyusun konsep rekomendasi destinasi berbasis OpenStreetMap.", "Merancang personalisasi minat dan perencana perjalanan visual.", "Memetakan alur panduan suara berdasarkan lokasi wisatawan."]
  },
  {
    id: "streaming-film-anime",
    title: "Website film & anime",
    category: "Web",
    context: "Proyek pengembangan web",
    year: "2024",
    cover: "assets/art/cover-web.webp",
    summary: "Antarmuka katalog dan pemutar video dengan navigasi antarhalaman.",
    tools: ["HTML", "CSS", "JavaScript"],
    detail: "Saya membangun antarmuka website streaming film dan anime. Fokus proyek ini adalah menyusun daftar konten dan menghubungkannya dengan tampilan pemutar video.",
    highlights: ["Membuat halaman daftar film dan anime.", "Membangun halaman pemutar video.", "Mengimplementasikan navigasi antarhalaman menggunakan teknologi web dasar."]
  },
  {
    id: "dashboard-streamlit",
    title: "Dashboard analisis data",
    category: "Data",
    context: "Proyek pelatihan Dicoding",
    year: "2024",
    visual: "trends",
    summary: "Eksplorasi data dengan Python yang disajikan melalui dashboard Streamlit.",
    tools: ["Python", "Streamlit", "EDA"],
    detail: "Dalam Coding Camp DBS Foundation × Dicoding, saya mengerjakan rangkaian analisis dari pembersihan data hingga penyajian temuan lewat dashboard.",
    highlights: ["Membersihkan dan mengeksplorasi data menggunakan Python.", "Membuat grafik untuk menjelaskan hasil analisis.", "Menyatukan visualisasi dalam dashboard Streamlit."]
  },
  {
    id: "dashboard-bank-sleman",
    title: "Dashboard operasional bank",
    category: "Data",
    context: "Magang · PT BPR Bank Sleman (Perseroda)",
    year: "2026",
    visual: "bank",
    summary: "Pengolahan serta validasi data untuk indikator pemantauan operasional.",
    tools: ["Metabase", "Validasi data", "Visualisasi"],
    detail: "Selama magang sebagai Data Analyst & ITMIS Intern, saya mengolah dan memeriksa data operasional, kemudian mengembangkan dashboard sesuai kebutuhan pemantauan tim.",
    highlights: ["Membersihkan dan memvalidasi data sebelum analisis.", "Menyajikan indikator operasional di Metabase.", "Menata visualisasi agar informasi dapat dipantau secara terstruktur."]
  },
  {
    id: "administrasi-sekolah",
    title: "Administrasi sekolah",
    category: "Aplikasi",
    context: "Aplikasi desktop",
    year: "2024",
    visual: "desktop",
    summary: "Aplikasi tata usaha untuk data siswa, guru, dan pembayaran sekolah.",
    tools: ["C#", ".NET Framework", "CRUD"],
    detail: "Saya mengembangkan aplikasi desktop untuk membantu tata usaha mengelola tiga kelompok data dalam satu antarmuka.",
    highlights: ["Mengimplementasikan operasi tambah, baca, ubah, dan hapus.", "Mengintegrasikan penyimpanan data dengan basis data.", "Merancang antarmuka untuk mengelola siswa, guru, dan pembayaran sekolah."]
  },
  {
    id: "analisis-covid19",
    title: "Analisis tren COVID-19",
    category: "Data",
    context: "Proyek pelatihan DQLab",
    year: "2024",
    visual: "data",
    summary: "Membersihkan data dan memvisualisasikan perubahan tren dari waktu ke waktu.",
    tools: ["Python", "Analisis tren", "Visualisasi"],
    detail: "Dalam studi kasus DQLab, saya mengolah data COVID-19 untuk membaca pola perkembangan dan menyampaikan temuan dalam bentuk grafik.",
    highlights: ["Membersihkan data sebelum membandingkan tren.", "Menganalisis pola perubahan dari waktu ke waktu.", "Menyajikan temuan melalui visualisasi data."]
  }
];
