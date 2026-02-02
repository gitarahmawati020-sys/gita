import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";
import { Activity, BarChart3, History, BookOpen, ArrowRight, Shield } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const { data: metrics } = trpc.prediction.getMetrics.useQuery();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      {/* Navigation */}
      <nav className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <Activity className="w-5 h-5 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">Lung Cancer Risk Prediction System</h1>
              <p className="text-xs text-muted-foreground">LCRPS v1.0</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-muted-foreground">Welcome, {user?.name}</span>
                {user?.role === "admin" && (
                  <Link href="/admin">
                    <Button size="sm" variant="outline" className="gap-2">
                      <Shield className="w-4 h-4" />
                      Admin
                    </Button>
                  </Link>
                )}
                <Link href="/predict">
                  <Button size="sm" className="gap-2">
                    <Activity className="w-4 h-4" />
                    Make Prediction
                  </Button>
                </Link>
              </>
            ) : (
              <a href={getLoginUrl()}>
                <Button size="sm">Sign In</Button>
              </a>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-12">
        {/* Header Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-2">
            Lung Cancer Risk Prediction System (LCRPS)
          </h2>
          <p className="text-lg text-muted-foreground">
            Welcome! Use advanced machine learning to generate a risk prediction and view your assessment history.
          </p>
        </div>

        {/* Metrics Cards */}
        {metrics && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            <Card className="border-border/50 bg-card/50 backdrop-blur">
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Accuracy</p>
                  <p className="text-4xl font-bold text-accent">{metrics.accuracy}%</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur">
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Recall</p>
                  <p className="text-4xl font-bold text-accent">{metrics.recall}%</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur">
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Precision</p>
                  <p className="text-4xl font-bold text-accent">{metrics.precision}%</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur">
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">ROC AUC</p>
                  <p className="text-4xl font-bold text-accent">{metrics.rocAuc}%</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <Link href="/predict" className="md:col-span-1">
            <Button className="w-full h-20 text-base gap-2" size="lg">
              <Activity className="w-5 h-5" />
              Make Prediction
            </Button>
          </Link>
          <Link href="/metrics" className="md:col-span-1">
            <Button variant="outline" className="w-full h-20 text-base gap-2" size="lg">
              <BarChart3 className="w-5 h-5" />
              Model Performance
            </Button>
          </Link>
          <Link href="/history" className="md:col-span-1">
            <Button variant="outline" className="w-full h-20 text-base gap-2" size="lg">
              <History className="w-5 h-5" />
              Prediction History
            </Button>
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Patient Data Input */}
          <Card className="border-border/50 hover:border-accent/50 transition-colors">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">Patient Data Input</CardTitle>
                  <CardDescription>Enter patient information to generate a risk assessment</CardDescription>
                </div>
                <Activity className="w-6 h-6 text-accent" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Comprehensive form with 29 health features including demographics, smoking history, environmental exposure, medical history, symptoms, and lifestyle factors.
              </p>
              {isAuthenticated ? (
                <Link href="/predict">
                  <Button variant="outline" size="sm" className="gap-2">
                    Start Now <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              ) : (
                <a href={getLoginUrl()}>
                  <Button variant="outline" size="sm">Sign In to Start</Button>
                </a>
              )}
            </CardContent>
          </Card>

          {/* Model Performance */}
          <Card className="border-border/50 hover:border-accent/50 transition-colors">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">Model Performance</CardTitle>
                  <CardDescription>View model metrics and training statistics</CardDescription>
                </div>
                <BarChart3 className="w-6 h-6 text-accent" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Logistic Regression with SMOTE. View accuracy, precision, recall, F1 score, ROC AUC, and dataset distribution.
              </p>
              <Link href="/metrics">
                <Button variant="outline" size="sm" className="gap-2">
                  View Metrics <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Prediction History */}
          <Card className="border-border/50 hover:border-accent/50 transition-colors">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">Prediction History</CardTitle>
                  <CardDescription>Manage and review previous predictions</CardDescription>
                </div>
                <History className="w-6 h-6 text-accent" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Access all your previous predictions with detailed results, timestamps, and patient information.
              </p>
              {isAuthenticated ? (
                <Link href="/history">
                  <Button variant="outline" size="sm" className="gap-2">
                    View History <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              ) : (
                <a href={getLoginUrl()}>
                  <Button variant="outline" size="sm">Sign In to View</Button>
                </a>
              )}
            </CardContent>
          </Card>

          {/* Installation Guide */}
          <Card className="border-border/50 hover:border-accent/50 transition-colors">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">Installation Guide</CardTitle>
                  <CardDescription>Setup and deployment instructions</CardDescription>
                </div>
                <BookOpen className="w-6 h-6 text-accent" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Complete documentation for system requirements, installation steps, configuration, and troubleshooting.
              </p>
              <Link href="/guide">
                <Button variant="outline" size="sm" className="gap-2">
                  Read Guide <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Info Section */}
        <Card className="border-border/50 bg-secondary/5">
          <CardContent className="pt-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">About LCRPS</h3>
              <p className="text-sm text-muted-foreground">
                This system uses a Logistic Regression model trained with SMOTE on 5,000 patient records to predict lung cancer risk. The model analyzes 29 health features and provides risk assessment with probability scores. All predictions are stored securely and can be reviewed in your prediction history.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div>
                  <p className="text-2xl font-bold text-accent">5000</p>
                  <p className="text-xs text-muted-foreground">Training Samples</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-accent">29</p>
                  <p className="text-xs text-muted-foreground">Health Features</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-accent">v1.0</p>
                  <p className="text-xs text-muted-foreground">System Version</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-20 bg-background/50">
        <div className="container py-8 text-center text-sm text-muted-foreground">
          <p>© 2024 Lung Cancer Risk Prediction System. All rights reserved.</p>
          <p className="mt-2">Disclaimer: This system is for informational purposes only and should not replace professional medical diagnosis.</p>
        </div>
      </footer>
    </div>
  );
}
