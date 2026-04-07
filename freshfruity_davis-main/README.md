# Mini Proposal: FreshFruity Analytics Dashboard
**Mata Kuliah:** Data Visualisasi Sistem Informasi  
**Topik:** Pembuatan Dashboard Analitik Interaktif Berbasis Web  

---

## 1. Latar Belakang
Manajemen data penjualan pada toko retail seringkali masih bersifat tekstual dan sulit dipahami secara sepintas. "FreshFruity Analytics Dashboard" merupakan sebuah proyek aplikasi antarmuka web interaktif yang dikembangkan untuk menjawab persoalan tersebut, berfokus pada data metrik penjualan sebuah toko buah premium organik fiktif. 

Melalui penerapan konsep *Clean Design* dan antarmuka *Glassmorphism*, proyek ini tidak hanya bertujuan untuk menuntaskan kewajiban secara fungsional dalam mengolah data, tetapi juga menghadirkan pengalaman visual kelas enterprise di mana data mentah divisualisasikan sedemikian rupa untuk mempermudah pengambilan keputusan secara cepat (*Business Intelligence*).

## 2. Tech Stack & Teknologi yang Digunakan
Proyek ini dibangun memanfaatkan ekosistem pengembangan web modern untuk memastikan performa yang *blazing-fast* dan *scalable*:
*   **Core Framework:** ReactJS (v19) dipadankan dengan konfigurasi *bundler* Vite untuk *Hot-Module Replacement* (HMR) yang instan.
*   **Bahasa Pemrograman:** TypeScript, untuk *strict-typing* menghindari error struktur data saat di-compile.
*   **Styling (UI/UX):** Menggunakan Tailwind CSS versi ke-4.
*   **Library Visualisasi:** `recharts` (Disesuaikan di atas standar D3.js) untuk menggambar struktur komponen Line, Bar, dan Pie Chart yang interaktif.
*   **Sistem Iconografi:** `lucide-react` untuk komponen ikon web yang semantik dan presisi.

## 3. Sumber Data
Berdasarkan ketentuan tugas, pembuatan memproses **Data Buatan Sendiri (Dummy Data) JSON**. Data disimpan dengan skema metrik bisnis (`fruitData.json`) yang mencakup ringkasan metrik, grafik laba bersih/kotor bulanan, komparasi produk, distribusi kategori, sampai data faktur pembelanjaan terakhir.

## 4. Implementasi Fitur Wajib
### A. Indikator Kinerja Utama (KPI Metrics)
Dashboard ini memiliki **empat indikator inti** yang berada di bagian paling atas untuk merangkum totalitas isi data (*Executive Summary*):
1. **Total Pendapatan:** (Keseluruhan nilai akumulasi revenue kotor per transaksi).
2. **Total Transaksi:** (Jumlah faktur/transaksi yang telah diselesaikan maupun berstatus tertunda).
3. **Rata-Rata Penjualan:** (Pembagian metrik revenue secara harian yang digunakan memantau target *hustle* harian).
4. **Buah Terlaris:** (Statistik penting; metrik "Pisang Cavendish").

### B. Implementasi Visualisasi Data
Memenuhi kewajiban integrasi Chart:
*   **Area/Line Chart (Tren):** Menampilkan perbandingan performa korelasi langsung garis *Pendapatan (Kotor)* dan laba/keuntungan murni agar bisa dipantau seberapa efisien toko tersebut setiap bulannya.
*   **Bar Chart (Perbandingan):** Grafik metrik horizontal *(Top 5 Best-Selling)*, digunakan mengukur tonase yang paling banyak laku dari satuan buah yang diekspor.
*   **Pie Chart (Distribusi):** Diubah ke wujud komposisi *Donut Chart* dari variasi klasifikasi buah (Tropis, Citrus, Berries, dsb) untuk menentukan segmentasi yang mendominasi pasar.
*   **Table UI:** Data set tingkat dasar transaksi *timeline* terakhir (Faktur, Pelanggan, hingga total biaya).

## 5. Ringkasan Analisis Singkat
Seperti yang tercantum sebagai salah satu kewajiban menjawab wawasan di dalam Dashboard yang diimplementasikan pada bagian blok "*Data Intelligence*":
1. **Insight Utama (*Main Insight*):** Mayoritas pembelanjaan dikuasai lebih dari 45% dari buah-buahan lokal dengan iklim Tropis. Data ini menegaskan *demand* audiens yang kuat pada buah asli yang tumbuh di iklim hangat tropis dan kesegaran lokal.
2. **Tren Penjualan (*Identified Trend*):** Fluktuasi lonjakan grafik tajam berada pada kisaran paruh musim panas (Bulan Juli - Agustus), dan tren tersebut menurun merosot drastis menjelang akhir tahun menuju musim penghujan.
3. **Rekomendasi (*Actionable Recommendation*):** Divisi persediaan sebaiknya menimbun / meningkatkan suplai kuota buah-buahan tropis secara masif mendekati musim panas. Untuk kategori dengan penjualan lambat (*Berries* yang hanya 15%), dapat diatasi lewat program *Bundling* diskon silang dengan buah-buahan favorit.

## 6. Cara Menjalankan Website Secara Lokal
Untuk menjalankan sistem dan melihat preview interaktifnya secara *live*:
1. Pastikan NodeJS sudah terpasang.
2. Buka folder dari repositori dengan menggunakan aplikasi *Command Prompt* atau *Terminal*.
3. Jalankan `npm install` untuk mengunduh semua *library requirement*.
4. Jalankan perintah `npm run dev` untuk menjalankan *development server*.
5. Buka `http://localhost:5173/` di web browser.

---
**Prepared By:** [Nama Anda / Anggota Kelompok]  
**Institution:** Universitas Klabat (UNKLAB)  
