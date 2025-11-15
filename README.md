# Analisis Kualitas Website Canva Terhadap Kepuasan Pengguna Menggunakan Pendekatan WebQual 4.0

## 📋 Deskripsi Proyek

Repositori ini berisi:
1. **Proposal Penelitian Lengkap** - Dokumen proposal penelitian untuk analisis kualitas website Canva menggunakan metode WebQual 4.0
2. **Dashboard Analisis Data** - Dashboard interaktif untuk analisis data klaim asuransi dan demografi pelanggan

## 📁 Struktur Folder

```
/vercel/sandbox/
├── PROPOSAL_PENELITIAN.md          # Proposal penelitian lengkap
├── claims.csv                       # Data klaim asuransi
├── cust_demographics.csv            # Data demografi pelanggan
├── canva-webqual-dashboard/         # Aplikasi dashboard React
│   ├── public/
│   │   ├── claims.csv
│   │   └── cust_demographics.csv
│   ├── src/
│   │   ├── App.js                   # Komponen utama dashboard
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md                        # File ini
```

## 📊 Proposal Penelitian

### Judul
**Analisis Kualitas Website Canva Terhadap Kepuasan Pengguna Menggunakan Pendekatan WebQual 4.0**

### Ringkasan
Penelitian ini bertujuan untuk menganalisis kualitas website Canva menggunakan metode WebQual 4.0 yang mengukur tiga dimensi utama:

1. **Usability (Kegunaan)** - 8 indikator
2. **Information Quality (Kualitas Informasi)** - 7 indikator
3. **Service Interaction Quality (Kualitas Interaksi Layanan)** - 7 indikator

### Metodologi
- **Jenis Penelitian**: Kuantitatif dengan metode survei
- **Populasi**: Pengguna aktif website Canva di Indonesia
- **Sampel**: 400 responden (purposive sampling)
- **Instrumen**: Kuesioner dengan skala Likert 5 poin
- **Analisis**: Regresi Linear Berganda menggunakan SPSS

### Isi Proposal
Proposal penelitian lengkap mencakup:
- BAB I: Pendahuluan (Latar Belakang, Rumusan Masalah, Tujuan, Manfaat)
- BAB II: Landasan Teori (WebQual 4.0, Kepuasan Pengguna, Kerangka Pemikiran, Hipotesis)
- BAB III: Metodologi Penelitian (Populasi, Sampel, Variabel, Instrumen, Teknik Analisis)
- BAB IV: Jadwal Penelitian
- BAB V: Anggaran Penelitian
- Daftar Pustaka
- Lampiran (Kuesioner, Tabel r, Template Output SPSS)

**Lihat file lengkap**: [PROPOSAL_PENELITIAN.md](./PROPOSAL_PENELITIAN.md)

## 🎨 Dashboard Analisis Data

Dashboard interaktif yang menampilkan analisis komprehensif dari data klaim asuransi dan demografi pelanggan.

### Fitur Dashboard

#### 📈 Key Metrics
- Total Claims: 1,100 klaim
- Fraudulent Claims: Jumlah dan persentase klaim fraud
- Total Amount: Total nilai klaim dalam jutaan dollar
- Total Customers: 1,085 pelanggan

#### 📊 Visualisasi Data

1. **Claims by Incident Cause** (Bar Chart)
   - Driver error
   - Other driver error
   - Natural causes
   - Crime
   - Other causes

2. **Claims by Type** (Pie Chart)
   - Material only
   - Material and injury
   - Injury only

3. **Claims by Area** (Bar Chart)
   - Auto
   - Home

4. **Customer Gender Distribution** (Pie Chart)
   - Male
   - Female

5. **Customer Segments** (Bar Chart)
   - Gold
   - Platinum
   - Silver

6. **Top 10 States by Customers** (Horizontal Bar Chart)
   - Distribusi pelanggan berdasarkan negara bagian

### Teknologi yang Digunakan

- **React 18** - Framework JavaScript
- **Recharts** - Library untuk visualisasi data
- **Tailwind CSS 3.4.1** - Framework CSS untuk styling
- **PapaParse** - Parser untuk file CSV
- **PostCSS** - Tool untuk transformasi CSS

## 🚀 Cara Menjalankan Dashboard

### Prerequisites
- Node.js 14+ dan npm

### Instalasi dan Menjalankan

```bash
# Masuk ke folder dashboard
cd canva-webqual-dashboard

# Install dependencies (sudah dilakukan)
npm install

# Jalankan development server
npm start
```

Dashboard akan terbuka di browser pada `http://localhost:3000`

### Build untuk Production

```bash
# Build aplikasi
npm run build

# Folder build/ akan berisi file production-ready
```

## 📝 Kuesioner Penelitian

Kuesioner penelitian terdiri dari 5 bagian:

### Bagian A: Data Demografi (7 pertanyaan)
- Jenis Kelamin
- Usia
- Pendidikan Terakhir
- Pekerjaan
- Lama Menggunakan Canva
- Frekuensi Penggunaan
- Jenis Akun

### Bagian B: Usability (8 pertanyaan)
Mengukur kemudahan penggunaan website Canva

### Bagian C: Information Quality (7 pertanyaan)
Mengukur kualitas informasi yang disediakan

### Bagian D: Service Interaction Quality (7 pertanyaan)
Mengukur kualitas interaksi layanan

### Bagian E: Kepuasan Pengguna (4 pertanyaan)
Mengukur tingkat kepuasan pengguna

**Skala Pengukuran**: Likert 5 poin (1=Sangat Tidak Setuju, 5=Sangat Setuju)

## 📊 Data yang Tersedia

### 1. claims.csv (1,100 baris)
Kolom:
- claim_id
- customer_id
- incident_cause
- claim_date
- claim_area
- police_report
- claim_type
- claim_amount
- total_policy_claims
- fraudulent

### 2. cust_demographics.csv (1,085 baris)
Kolom:
- CUST_ID
- gender
- DateOfBirth
- State
- Contact
- Segment

## 🎯 Hipotesis Penelitian

- **H1**: Usability berpengaruh positif dan signifikan terhadap kepuasan pengguna
- **H2**: Information Quality berpengaruh positif dan signifikan terhadap kepuasan pengguna
- **H3**: Service Interaction Quality berpengaruh positif dan signifikan terhadap kepuasan pengguna
- **H4**: Ketiga dimensi secara simultan berpengaruh terhadap kepuasan pengguna

## 📈 Analisis Statistik yang Akan Dilakukan

1. **Uji Validitas** - Pearson Correlation
2. **Uji Reliabilitas** - Cronbach's Alpha
3. **Uji Asumsi Klasik**:
   - Uji Normalitas (Kolmogorov-Smirnov)
   - Uji Multikolinearitas (VIF)
   - Uji Heteroskedastisitas (Glejser)
   - Uji Linearitas
4. **Analisis Deskriptif** - Mean, Standar Deviasi
5. **Regresi Linear Berganda**
6. **Uji Hipotesis**:
   - Uji t (Parsial)
   - Uji F (Simultan)
   - Koefisien Determinasi (R²)

## 📚 Referensi Utama

1. Barnes, S. J., & Vidgen, R. T. (2002). An Integrative Approach to the Assessment of E-Commerce Quality. *Journal of Electronic Commerce Research*, 3(3), 114-127.

2. Barnes, S. J., & Vidgen, R. (2006). Data triangulation and web quality metrics: A case study in e-government. *Information & Management*, 43(6), 767-777.

3. Kotler, P., & Keller, K. L. (2016). *Marketing Management* (15th ed.). Pearson Education.

## 💡 Manfaat Penelitian

### Manfaat Teoritis
- Kontribusi pada pengembangan ilmu sistem informasi
- Memperkaya literatur tentang WebQual 4.0

### Manfaat Praktis
- Masukan untuk Canva dalam meningkatkan kualitas website
- Referensi bagi platform sejenis
- Pemahaman pengguna tentang kualitas layanan

## 📞 Kontak

Untuk pertanyaan atau diskusi lebih lanjut tentang penelitian ini, silakan hubungi:

[Nama Peneliti]
[Email]
[Institusi]

## 📄 Lisensi

Dokumen penelitian ini dibuat untuk keperluan akademis.

---

**Catatan**: Dashboard ini menggunakan data sampel untuk demonstrasi. Untuk penelitian aktual tentang Canva, diperlukan pengumpulan data primer melalui survei kepada pengguna Canva yang sebenarnya.
