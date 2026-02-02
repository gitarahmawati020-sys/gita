# Sistem Prediksi Risiko Kanker Paru - Panduan Instalasi

## Daftar Isi

1. [Tentang Sistem](#tentang-sistem)
2. [Persyaratan Sistem](#persyaratan-sistem)
3. [Instalasi](#instalasi)
4. [Konfigurasi](#konfigurasi)
5. [Model Training](#model-training)
6. [Penggunaan](#penggunaan)
7. [Troubleshooting](#troubleshooting)

---

## Tentang Sistem

Sistem Prediksi Risiko Kanker Paru adalah aplikasi web berbasis machine learning yang menggunakan **Logistic Regression** dengan teknik **SMOTE** untuk memprediksi risiko kanker paru berdasarkan data kesehatan pasien.

### Fitur Utama

- Prediksi risiko kanker paru real-time
- Model performance metrics (akurasi, presisi, recall, F1, ROC AUC)
- Riwayat prediksi yang tersimpan
- Dashboard dengan visualisasi data
- Export hasil prediksi ke CSV/PDF
- Autentikasi aman dengan OAuth

### Dataset

- Total Sampel: 5000 data pasien
- Fitur Input: 29 fitur kesehatan
- Target Variable: Risiko kanker paru (0 = Rendah, 1 = Tinggi)
- Class Distribution: 75.12% negatif, 24.88% positif

---

## Persyaratan Sistem

### Software Minimum

- Node.js v18 atau lebih tinggi
- npm atau pnpm package manager
- MySQL 8.0 atau MariaDB 10.5+
- Python 3.8+
- Git 2.0+

### Python Libraries

```
pandas>=1.3.0
scikit-learn>=1.0.0
imbalanced-learn>=0.8
numpy>=1.21.0
```

### Hardware Minimum

- CPU: Dual-core processor
- RAM: 4GB minimum (8GB recommended)
- Storage: 2GB free space
- Network: Koneksi internet

---

## Instalasi

### Langkah 1: Clone Repository

```bash
git clone <repository-url>
cd lung-cancer-prediction
```

### Langkah 2: Install Dependencies

```bash
pnpm install
```

### Langkah 3: Setup Database

Buat database MySQL:

```sql
CREATE DATABASE lung_cancer CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'lung_user'@'localhost' IDENTIFIED BY 'secure_password_here';
GRANT ALL PRIVILEGES ON lung_cancer.* TO 'lung_user'@'localhost';
FLUSH PRIVILEGES;
```

### Langkah 4: Konfigurasi Environment

Buat file `.env` di root directory:

```env
DATABASE_URL="mysql://lung_user:secure_password_here@localhost:3306/lung_cancer"
JWT_SECRET="your_generated_jwt_secret_here"
NODE_ENV="development"
PORT=3000
```

### Langkah 5: Jalankan Database Migration

```bash
pnpm db:push
```

### Langkah 6: Install Python Dependencies

```bash
pip install pandas scikit-learn imbalanced-learn numpy
```

### Langkah 7: Verifikasi Dataset

```bash
ls -la upload/lung_cancer.csv
```

---

## Konfigurasi

### Environment Variables

| Variable | Deskripsi | Contoh |
|----------|-----------|--------|
| DATABASE_URL | MySQL connection string | mysql://user:pass@localhost:3306/db |
| JWT_SECRET | Secret key untuk JWT signing | random_string_32_chars_min |
| NODE_ENV | Environment type | development atau production |
| PORT | Server port | 3000 |

### Generate JWT Secret

```bash
openssl rand -base64 32
```

---

## Model Training

Model akan dilatih secara otomatis pada peluncuran pertama aplikasi. Proses ini mencakup:

1. Data Loading dari upload/lung_cancer.csv
2. Data Preprocessing dengan StandardScaler
3. SMOTE Application untuk mengatasi ketidakseimbangan kelas
4. Logistic Regression Training
5. Model Evaluation
6. Model Serialization ke folder models/

File yang dihasilkan:
- models/model.pkl - Trained model
- models/scaler.pkl - Feature scaler
- models/metrics.json - Performance metrics

---

## Penggunaan

### Menjalankan Development Server

```bash
pnpm dev
```

Server akan berjalan di http://localhost:3000

### Menjalankan Production Build

```bash
pnpm build
pnpm start
```

### Workflow Penggunaan

1. Login dengan akun Anda
2. Isi formulir dengan 29 fitur kesehatan pasien
3. Klik tombol "Buat Prediksi"
4. Lihat hasil prediksi dengan probabilitas
5. Akses "Riwayat Prediksi" untuk melihat semua prediksi
6. Lihat "Metrik Performa" untuk analisis model

---

## Troubleshooting

### Database Connection Error

```bash
# Verifikasi MySQL server berjalan
mysql -u root -p

# Cek DATABASE_URL di .env file
# Pastikan username dan password benar
```

### Model Training Failed

```bash
pip install scikit-learn imbalanced-learn pandas numpy
```

### Port Already in Use

```bash
PORT=3001 pnpm dev
```

### Dependencies Installation Error

```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

---

**Versi**: 1.0.0
**Terakhir diperbarui**: Januari 2024
