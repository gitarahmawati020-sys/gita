import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, TrendingUp } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

export default function MetricsPage() {
  const { data: metrics, isLoading } = trpc.prediction.getMetrics.useQuery();

  const metricsData = metrics ? [
    { name: "Akurasi", value: metrics.accuracy },
    { name: "Presisi", value: metrics.precision },
    { name: "Recall", value: metrics.recall },
    { name: "F1 Score", value: metrics.f1Score },
  ] : [];

  const rocData = metrics ? [
    { name: "ROC AUC", value: metrics.rocAuc },
  ] : [];

  const classDistribution = metrics ? [
    { name: "Negatif", value: metrics.negativeSamples, fill: "#10b981" },
    { name: "Positif", value: metrics.positiveSamples, fill: "#ef4444" },
  ] : [];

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
          <h1 className="text-2xl font-bold text-foreground">Metrik Performa Model</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-12">
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Memuat metrik model...</p>
          </div>
        ) : !metrics ? (
          <Card className="border-border/50">
            <CardContent className="pt-6">
              <p className="text-muted-foreground">Model belum dilatih. Silakan tunggu hingga model selesai dilatih.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Key Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <Card className="border-border/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Akurasi</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-accent">{metrics.accuracy}%</div>
                  <p className="text-xs text-muted-foreground mt-1">Tingkat prediksi benar</p>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Presisi</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-accent">{metrics.precision}%</div>
                  <p className="text-xs text-muted-foreground mt-1">Prediksi positif akurat</p>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Recall</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-accent">{metrics.recall}%</div>
                  <p className="text-xs text-muted-foreground mt-1">Kasus positif terdeteksi</p>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">F1 Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-accent">{metrics.f1Score}%</div>
                  <p className="text-xs text-muted-foreground mt-1">Keseimbangan presisi-recall</p>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">ROC AUC</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-accent">{metrics.rocAuc}%</div>
                  <p className="text-xs text-muted-foreground mt-1">Kurva ROC area</p>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Performance Metrics Chart */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Performa Metrik</CardTitle>
                  <CardDescription>Perbandingan metrik evaluasi model</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={metricsData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
                      <YAxis stroke="var(--color-muted-foreground)" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "var(--color-card)",
                          border: "1px solid var(--color-border)",
                          borderRadius: "0.5rem",
                        }}
                      />
                      <Bar dataKey="value" fill="var(--color-accent)" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Class Distribution */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Distribusi Kelas Dataset</CardTitle>
                  <CardDescription>Perbandingan sampel positif dan negatif</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={classDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {classDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Model Information */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Informasi Model</CardTitle>
                <CardDescription>Detail pelatihan dan dataset</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Sampel</p>
                      <p className="text-2xl font-bold text-foreground">{metrics.totalSamples.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Sampel Positif</p>
                      <p className="text-2xl font-bold text-destructive">{metrics.positiveSamples.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Sampel Negatif</p>
                      <p className="text-2xl font-bold text-secondary">{metrics.negativeSamples.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <p className="text-lg font-semibold text-accent">Model Siap</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Model Description */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Tentang Model</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Algoritma</h4>
                  <p className="text-sm text-muted-foreground">
                    Model menggunakan Logistic Regression dengan teknik SMOTE (Synthetic Minority Over-sampling Technique) untuk menangani ketidakseimbangan data. Logistic Regression adalah algoritma klasifikasi linear yang efektif untuk prediksi biner.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Fitur Input</h4>
                  <p className="text-sm text-muted-foreground">
                    Model menerima 29 fitur kesehatan termasuk data demografis, riwayat merokok, paparan lingkungan, riwayat medis, gejala, pengukuran fisik, dan informasi gaya hidup.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">SMOTE</h4>
                  <p className="text-sm text-muted-foreground">
                    SMOTE digunakan untuk mengatasi ketidakseimbangan kelas dengan membuat sampel sintetis dari kelas minoritas, meningkatkan performa model dalam mendeteksi kasus positif.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Link href="/predict">
                <Button className="gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Buat Prediksi Baru
                </Button>
              </Link>
              <Link href="/history">
                <Button variant="outline">Lihat Riwayat</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
