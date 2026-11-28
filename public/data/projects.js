// Urutan tiga proyek teratas menentukan tampilan awal. Setiap id juga menjadi tautan permanen.
window.PORTFOLIO_PROJECTS = [
  {
    id: "dashboard-bank-sleman",
    title: "Dashboard operasional Bank Sleman",
    category: "Data & BI",
    context: "PT BPR Bank Sleman (Perseroda) · Magang",
    year: "2026",
    visual: "bank",
    summary: "Dari kueri SQL dan pemeriksaan kualitas data sampai dashboard yang digunakan untuk memantau indikator operasional.",
    tools: ["SQL", "Metabase", "Linux Ubuntu"],
    detail: "Tim IT perlu membaca data operasional perbankan dalam tampilan yang sesuai dengan kebutuhan pemantauan. Sebelum menentukan grafik, saya mendiskusikan kebutuhan informasi dan memeriksa apakah data sumber cukup konsisten untuk dibandingkan.",
    role: "Sebagai Data Analyst & ITMIS Intern, saya ikut merumuskan kebutuhan data, mengerjakan pengolahan, dan merancang dashboard bersama tim IT.",
    highlights: [
      "Mengambil data menggunakan kueri SQL, memeriksa nilai kosong serta baris duplikat, lalu mentransformasi data untuk analisis.",
      "Melakukan EDA untuk memahami distribusi, mendeteksi pencilan, dan menelusuri hubungan antarvariabel.",
      "Membandingkan pilihan alat, menata urutan indikator di Metabase, lalu menyampaikan hasil secara visual dan lisan kepada pengguna."
    ],
    result: "Dashboard interaktif di Metabase menyatukan indikator pemantauan operasional. Pembimbing lapangan memberi nilai 95/100 pada komponen Kerja Praktik. Ilustrasi alur di portofolio dibuat untuk menjelaskan proses tanpa menampilkan data internal bank.",
    url: "assets/dokumen/penilaian-magang-bank-sleman.pdf",
    linkLabel: "Buka penilaian magang (PDF)"
  },
  {
    id: "deteksi-deepfake",
    title: "Deteksi wajah deepfake",
    category: "Riset ML",
    context: "Skripsi S1 Informatika · Universitas AMIKOM Yogyakarta",
    year: "2026",
    visual: "research",
    summary: "Menguji tiga arsitektur CNN pada citra wajah dan memeriksa seberapa sering model melewatkan wajah palsu.",
    tools: ["Python", "TensorFlow / Keras", "OpenCV"],
    detail: "Saya membandingkan VGG16, ResNet50, dan EfficientNetB0 pada subset Deepfakes dari FaceForensics++ C23. Selain akurasi, saya mengukur recall kelas Fake untuk melihat proporsi citra palsu yang berhasil dikenali.",
    role: "Sebagai peneliti skripsi, saya menyiapkan data, menyusun protokol eksperimen, melatih ketiga model, dan membaca hasil pengujian.",
    highlights: [
      "Mengelompokkan video yang berhubungan sebelum mengekstrak frame agar citra dari sumber terkait berada pada partisi data yang sama.",
      "Menyiapkan 19.858 citra wajah dengan deteksi Haar Cascade. Sebanyak 2.791 citra digunakan untuk pengujian.",
      "Melakukan feature extraction dan fine-tuning dari bobot ImageNet. Tiap arsitektur dijalankan dengan tiga random seed, yaitu 42, 123, dan 2026.",
      "Menyediakan aplikasi Streamlit untuk mencoba VGG16 pada satu gambar JPG atau PNG. Aplikasi mendeteksi area wajah dengan OpenCV dan menampilkan prediksi pada ambang 0,5."
    ],
    result: "Dalam protokol ini VGG16 mencatat rata-rata akurasi 91,20% dan recall Fake 85,03%. Artinya, sekitar 15 dari setiap 100 citra palsu masih terlewat pada ambang 0,5. Hasil tersebut berlaku pada subset Deepfakes C23 yang diuji.",
    demo: "research",
    url: "https://github.com/Yebbb15/deepfake-streamlit",
    linkLabel: "Lihat kode aplikasi Streamlit"
  },
  {
    id: "eksplora",
    title: "Eksplora",
    category: "Aplikasi",
    context: "Proyek tim · Asisten wisata mobile",
    year: "2025",
    cover: "assets/art/cover-eksplora.webp",
    summary: "Rancangan asisten wisata yang membantu pengguna memilih destinasi berdasarkan minat dan lokasi.",
    tools: ["Dart", "Flutter", "OpenStreetMap"],
    detail: "Wisatawan memerlukan cara untuk menemukan destinasi yang sesuai dengan minat mereka, termasuk tempat yang jarang terekspos. Eksplora menggabungkan pencarian berbasis lokasi dan perencanaan perjalanan dalam satu konsep aplikasi.",
    role: "Saya merancang empat fitur inti beserta alur pengguna. Implementasi aplikasi tersedia di repositori proyek tim.",
    highlights: [
      "Menyusun konsep rekomendasi destinasi dengan peta OpenStreetMap dan personalisasi berdasarkan minat.",
      "Merancang perencana perjalanan visual agar pengguna dapat menyusun tujuan yang ingin dikunjungi.",
      "Memetakan alur panduan suara yang mempertimbangkan lokasi wisatawan."
    ],
    result: "Rancangan menghubungkan penemuan destinasi, pemilihan tempat, dan perencanaan rute. Repositori memuat aplikasi Flutter beserta halaman peta, preferensi, favorit, dan perencana perjalanan.",
    url: "https://github.com/AbidinoNurkhiansyah/eksplora-app",
    linkLabel: "Lihat repositori Eksplora"
  },
  {
    id: "dashboard-streamlit",
    title: "Dashboard analisis data",
    category: "Data & BI",
    context: "Proyek pelatihan · DBS Foundation × Dicoding",
    year: "2024",
    visual: "trends",
    summary: "Mengubah hasil eksplorasi Python menjadi dashboard Streamlit yang dapat dibaca lewat browser.",
    tools: ["Python", "pandas", "Streamlit"],
    detail: "Temuan yang tersebar di tabel dan grafik perlu disusun agar pembaca dapat mengikuti pertanyaan analisis. Saya mengerjakan alur analisis dari pembersihan data sampai penyajian hasil di browser.",
    role: "Saya membersihkan dan mengeksplorasi data, memilih visualisasi, dan membangun dashboard pada proyek pelatihan.",
    highlights: ["Memeriksa data dengan pandas dan NumPy sebelum membandingkan pola.", "Membuat grafik dengan Matplotlib dan Seaborn, lalu menyusunnya berdasarkan pertanyaan analisis."],
    result: "Dashboard Streamlit menyajikan visualisasi dan penjelasan dalam satu antarmuka."
  },
  {
    id: "administrasi-sekolah",
    title: "Sistem administrasi sekolah",
    category: "Aplikasi",
    context: "Proyek aplikasi desktop",
    year: "2024",
    visual: "desktop",
    summary: "Aplikasi desktop untuk mengelola data siswa, guru, dan pembayaran melalui satu antarmuka.",
    tools: ["C#", ".NET Framework", "Basis data"],
    detail: "Administrasi sekolah mencakup beberapa jenis catatan yang perlu disimpan dan diperbarui. Proyek ini merancang alur pengelolaan data untuk tiga kebutuhan tata usaha.",
    role: "Saya mengembangkan fungsi administrasi, menghubungkan aplikasi dengan basis data, dan merancang antarmuka pengguna.",
    highlights: ["Menerapkan operasi tambah, baca, ubah, dan hapus (CRUD).", "Menyusun tampilan pengelolaan siswa, guru, dan pembayaran agar tiap jenis catatan mudah ditemukan."],
    result: "Aplikasi desktop C# dan .NET Framework menghubungkan tiga kelompok data dengan penyimpanan berbasis basis data."
  },
  {
    id: "streaming-film-anime",
    title: "AnimeKuy",
    category: "Web",
    context: "Proyek web · Katalog film dan anime",
    year: "2024",
    cover: "assets/art/cover-web.webp",
    summary: "Antarmuka katalog film dan anime dengan navigasi dari daftar konten ke pemutar video.",
    tools: ["HTML", "CSS", "JavaScript"],
    detail: "Penonton perlu berpindah dari daftar judul ke halaman tontonan tanpa kehilangan konteks. Dalam proyek ini saya mengerjakan antarmuka katalog dan alur navigasinya.",
    role: "Kontribusi saya berfokus pada halaman daftar, halaman pemutar, dan navigasi antarhalaman menggunakan teknologi web dasar.",
    highlights: ["Menata daftar film dan anime agar pengunjung dapat memilih judul.", "Menghubungkan halaman daftar, detail, dan pemutar melalui navigasi website."],
    result: "Repositori proyek memuat antarmuka katalog serta halaman PHP untuk daftar, pencarian, detail, dan penayangan.",
    url: "https://github.com/sihabbalwi/projectwebanimekuy",
    linkLabel: "Lihat repositori AnimeKuy"
  },
  {
    id: "analisis-covid19",
    title: "Analisis tren COVID-19",
    category: "Data & BI",
    context: "Studi kasus pelatihan · DQLab",
    year: "2024",
    visual: "data",
    summary: "Membaca perubahan dari waktu ke waktu melalui pembersihan data dan visualisasi tren.",
    tools: ["Python", "Data cleaning", "Visualisasi"],
    detail: "Saya mengolah data COVID-19 dalam studi kasus DQLab untuk menjelaskan perubahan pola dari waktu ke waktu.",
    role: "Saya mengerjakan pembersihan, analisis tren, dan penyajian hasil dalam bentuk grafik.",
    highlights: ["Merapikan data sebelum membandingkan periode.", "Membaca pola perubahan dan memilih visualisasi yang sesuai dengan urutan waktu."],
    result: "Rangkaian grafik menjelaskan pola perkembangan data untuk pembaca studi kasus."
  },
  {
    id: "dashboard-kedai-kopi",
    title: "Dashboard penjualan kedai kopi",
    category: "Data & BI",
    context: "Demo mandiri · Data simulasi",
    year: "2026",
    cover: "assets/art/cover-analytics.webp",
    summary: "Demo interaktif untuk membandingkan omzet harian dan peringkat menu selama dua minggu.",
    tools: ["JavaScript", "Agregasi", "Visualisasi"],
    detail: "Dua minggu transaksi simulasi digunakan untuk menunjukkan bagaimana catatan kasir dapat diringkas menjadi informasi penjualan.",
    role: "Saya menyusun contoh dashboard untuk memperagakan alur dari transaksi hingga ringkasan penjualan.",
    highlights: ["Menyeragamkan ejaan nama menu dan mengagregasikan jumlah gelas serta omzet per produk.", "Menghitung jumlah transaksi dan rata-rata belanja dari catatan yang sama."],
    result: "Pilih periode, telusuri omzet per hari, dan ubah urutan menu berdasarkan volume atau nilai penjualan.",
    demo: "coffee"
  }
];

// Hasil uji pada Tabel 3 naskah penelitian. Setiap kolom adalah rata-rata tiga seed.
window.PORTFOLIO_RESEARCH = {
  models: ["VGG16", "ResNet50", "EfficientNetB0"],
  metrics: [
    { label: "Akurasi", values: [91.20, 90.04, 80.15], note: "Proporsi seluruh citra uji yang diklasifikasikan dengan benar." },
    { label: "Recall Fake", values: [85.03, 83.14, 64.73], note: "Proporsi citra palsu yang dikenali. Nilai lebih tinggi berarti lebih sedikit deepfake yang terlewat." },
    { label: "F1 tertimbang", values: [91.16, 89.99, 79.65], note: "Gabungan presisi dan recall, dibobot menurut jumlah citra pada masing-masing kelas." },
    { label: "ROC-AUC", values: [98.32, 97.61, 93.99], note: "Kemampuan model membedakan kedua kelas di berbagai ambang. AUC ditampilkan dalam persen." }
  ]
};
