import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, Download, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function GuidelinePage() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    toast.success("Disalin ke clipboard");
    setTimeout(() => setCopied(null), 2000);
  };

  const codeBlocks = [
    {
      id: "install-deps",
      title: "1. Install Dependencies",
      code: "npm install\n# atau\npnpm install",
      description: "Instal semua dependencies yang diperlukan",
    },
    {
      id: "setup-env",
      title: "2. Setup Environment Variables",
      code: "DATABASE_URL=mysql://user:password@localhost:3306/lung_cancer\nJWT_SECRET=your_secret_key_here",
      description: "Konfigurasi variabel lingkungan untuk database dan autentikasi",
    },
    {
      id: "migrate-db",
      title: "3. Setup Database",
      code: "pnpm db:push",
      description: "Jalankan migrasi database untuk membuat tabel",
    },
    {
      id: "start-dev",
      title: "4. Jalankan Development Server",
      code: "pnpm dev",
      description: "Mulai server development di http://localhost:3000",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      {/* Header */}
      <div className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4 flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-foreground">Panduan Instalasi</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Overview */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Tentang Sistem Prediksi Kanker Paru</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Sistem Prediksi Risiko Kanker Paru adalah aplikasi web berbasis machine learning yang menggunakan Logistic Regression dengan teknik SMOTE untuk memprediksi risiko kanker paru berdasarkan data kesehatan pasien.
              </p>
              <div className="space-y-2">
                <h4 className="font-semibold text-foreground">Fitur Utama:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Prediksi risiko kanker paru real-time</li>
                  <li>Metrik performa model (akurasi, presisi, recall, F1, ROC AUC)</li>
                  <li>Riwayat prediksi yang tersimpan</li>
                  <li>Dashboard dengan visualisasi data</li>
                  <li>Export hasil prediksi ke CSV/PDF</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* System Requirements */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Persyaratan Sistem</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Software yang Diperlukan:</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>Node.js v18 atau lebih tinggi</li>
                    <li>npm atau pnpm package manager</li>
                    <li>MySQL 8.0 atau MariaDB 10.5+</li>
                    <li>Python 3.8+ (untuk model training)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Python Libraries:</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    <li>pandas - Data manipulation</li>
                    <li>scikit-learn - Machine learning</li>
                    <li>imbalanced-learn - SMOTE implementation</li>
                    <li>numpy - Numerical computing</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Installation Steps */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Langkah-Langkah Instalasi</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {codeBlocks.map((block) => (
                <div key={block.id} className="space-y-2">
                  <div>
                    <h4 className="font-semibold text-foreground">{block.title}</h4>
                    <p className="text-sm text-muted-foreground">{block.description}</p>
                  </div>
                  <div className="relative bg-muted/50 rounded-lg p-4 font-mono text-sm">
                    <pre className="text-foreground overflow-x-auto whitespace-pre-wrap break-words">
                      {block.code}
                    </pre>
                    <button
                      onClick={() => copyToClipboard(block.code, block.id)}
                      className="absolute top-2 right-2 p-2 hover:bg-muted rounded transition-colors"
                    >
                      <Copy className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Configuration */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Konfigurasi</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Database Connection</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Pastikan database MySQL sudah berjalan dan buat database baru untuk aplikasi ini:
                </p>
                <div className="relative bg-muted/50 rounded-lg p-4 font-mono text-sm">
                  <pre className="text-foreground">
{`CREATE DATABASE lung_cancer;
CREATE USER 'lung_user'@'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON lung_cancer.* TO 'lung_user'@'localhost';
FLUSH PRIVILEGES;`}
                  </pre>
                  <button
                    onClick={() => copyToClipboard(`CREATE DATABASE lung_cancer;\nCREATE USER 'lung_user'@'localhost' IDENTIFIED BY 'password';\nGRANT ALL PRIVILEGES ON lung_cancer.* TO 'lung_user'@'localhost';\nFLUSH PRIVILEGES;`, "db-setup")}
                    className="absolute top-2 right-2 p-2 hover:bg-muted rounded transition-colors"
                  >
                    <Copy className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">Environment File (.env)</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Buat file .env di root project dengan konfigurasi berikut:
                </p>
                <div className="relative bg-muted/50 rounded-lg p-4 font-mono text-sm">
                  <pre className="text-foreground">
{`DATABASE_URL="mysql://lung_user:password@localhost:3306/lung_cancer"
JWT_SECRET="your-secret-key-here"
NODE_ENV="development"`}
                  </pre>
                  <button
                    onClick={() => copyToClipboard(`DATABASE_URL="mysql://lung_user:password@localhost:3306/lung_cancer"\nJWT_SECRET="your-secret-key-here"\nNODE_ENV="development"`, "env-setup")}
                    className="absolute top-2 right-2 p-2 hover:bg-muted rounded transition-colors"
                  >
                    <Copy className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Model Training */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Model Training</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Model akan dilatih secara otomatis pada peluncuran pertama aplikasi menggunakan dataset lung_cancer.csv yang tersedia di folder upload/. Proses training mencakup:
              </p>
              <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                <li>Memuat dan memproses dataset (5000 sampel dengan 29 fitur)</li>
                <li>Normalisasi fitur menggunakan StandardScaler</li>
                <li>Menerapkan SMOTE untuk menangani ketidakseimbangan kelas</li>
                <li>Melatih model Logistic Regression</li>
                <li>Mengevaluasi performa pada test set</li>
                <li>Menyimpan model dan scaler untuk prediksi future</li>
              </ul>
              <div className="p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                <p className="text-sm text-muted-foreground">
                  <strong>Catatan:</strong> Training pertama kali mungkin memakan waktu beberapa menit tergantung spesifikasi sistem. File model akan disimpan di folder models/ untuk penggunaan berikutnya.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Usage */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Cara Penggunaan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">1. Masuk ke Sistem</h4>
                <p className="text-sm text-muted-foreground">
                  Klik tombol "Masuk" di halaman beranda dan autentikasi menggunakan akun Anda.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">2. Buat Prediksi</h4>
                <p className="text-sm text-muted-foreground">
                  Isi formulir dengan data kesehatan lengkap pasien (29 fitur). Pastikan semua field terisi dengan benar.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">3. Lihat Hasil</h4>
                <p className="text-sm text-muted-foreground">
                  Sistem akan menampilkan hasil prediksi berupa tingkat risiko (Tinggi/Rendah) dan probabilitas dalam persentase.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">4. Kelola Riwayat</h4>
                <p className="text-sm text-muted-foreground">
                  Akses halaman "Riwayat Prediksi" untuk melihat semua prediksi sebelumnya dan detail lengkapnya.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">5. Lihat Metrik Model</h4>
                <p className="text-sm text-muted-foreground">
                  Halaman "Metrik Performa" menampilkan akurasi, presisi, recall, F1 score, dan ROC AUC dari model.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Troubleshooting */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Troubleshooting</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-1">Database Connection Error</h4>
                <p className="text-sm text-muted-foreground">
                  Pastikan MySQL server berjalan dan DATABASE_URL di .env sudah benar. Cek juga username dan password database.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Model Training Failed</h4>
                <p className="text-sm text-muted-foreground">
                  Pastikan Python 3.8+ terinstal dan semua library yang diperlukan sudah diinstal. Jalankan: pip install pandas scikit-learn imbalanced-learn numpy
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Port 3000 Already in Use</h4>
                <p className="text-sm text-muted-foreground">
                  Gunakan port berbeda dengan menjalankan: PORT=3001 pnpm dev
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Dependencies Installation Error</h4>
                <p className="text-sm text-muted-foreground">
                  Coba hapus node_modules dan package-lock.json, kemudian jalankan pnpm install ulang.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Support */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Dukungan & Dokumentasi</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Untuk informasi lebih lanjut tentang teknologi yang digunakan:
              </p>
              <ul className="list-disc list-inside space-y-2 text-sm">
                <li>
                  <a href="https://nodejs.org" className="text-accent hover:underline">
                    Node.js Documentation
                  </a>
                </li>
                <li>
                  <a href="https://scikit-learn.org" className="text-accent hover:underline">
                    scikit-learn Documentation
                  </a>
                </li>
                <li>
                  <a href="https://imbalanced-learn.org" className="text-accent hover:underline">
                    imbalanced-learn Documentation
                  </a>
                </li>
                <li>
                  <a href="https://dev.mysql.com" className="text-accent hover:underline">
                    MySQL Documentation
                  </a>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Link href="/predict">
              <Button className="gap-2">
                Mulai Prediksi
              </Button>
            </Link>
            <Link href="/">
              <Button variant="outline">Kembali ke Beranda</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
