import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, AlertCircle, CheckCircle } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";

export default function HistoryPage() {
  const { isAuthenticated } = useAuth();
  const { data: history, isLoading } = trpc.prediction.getHistory.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Akses Ditolak</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Anda harus masuk untuk melihat riwayat prediksi.</p>
            <Link href="/">
              <Button variant="outline" className="w-full">Kembali ke Beranda</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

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
          <h1 className="text-2xl font-bold text-foreground">Riwayat Prediksi</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-12">
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Memuat riwayat prediksi...</p>
          </div>
        ) : !history || history.length === 0 ? (
          <Card className="border-border/50">
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground mb-4">Belum ada riwayat prediksi.</p>
              <Link href="/predict">
                <Button>Buat Prediksi Pertama</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {history.map((prediction) => (
              <Card key={prediction.id} className="border-border/50 hover:border-accent/50 transition-colors">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {prediction.riskLevel === "High" ? (
                          <AlertCircle className="w-5 h-5 text-destructive" />
                        ) : (
                          <CheckCircle className="w-5 h-5 text-secondary" />
                        )}
                        <h3 className="font-semibold text-foreground">
                          Risiko {prediction.riskLevel}
                        </h3>
                        <span className="text-2xl font-bold text-accent">
                          {prediction.riskProbability}%
                        </span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Usia</p>
                          <p className="font-semibold text-foreground">{prediction.age} tahun</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Perokok</p>
                          <p className="font-semibold text-foreground">{prediction.smoker === 1 ? "Ya" : "Tidak"}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Tanggal</p>
                          <p className="font-semibold text-foreground">
                            {new Date(prediction.createdAt).toLocaleDateString("id-ID")}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Waktu</p>
                          <p className="font-semibold text-foreground">
                            {new Date(prediction.createdAt).toLocaleTimeString("id-ID")}
                          </p>
                        </div>
                      </div>
                    </div>
                    <Link href={`/result/${prediction.id}`}>
                      <Button variant="outline" size="sm">
                        Lihat Detail
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8">
          <Link href="/predict">
            <Button className="gap-2">
              Buat Prediksi Baru
            </Button>
          </Link>
          <Link href="/metrics">
            <Button variant="outline">Metrik Model</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
