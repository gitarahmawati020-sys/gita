import { useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, AlertCircle, CheckCircle, Download } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";

export default function ResultPage() {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated } = useAuth();
  const { data: prediction, isLoading } = trpc.prediction.getHistory.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Access Denied</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">You must sign in to view results.</p>
            <Link href="/">
              <Button variant="outline" className="w-full">Back to Home</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const result = prediction?.find(p => p.id === parseInt(id || "0"));

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      {/* Header */}
      <div className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container py-4 flex items-center gap-4">
          <Link href="/history">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to History
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-foreground">Prediction Result</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-12">
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading result...</p>
          </div>
        ) : !result ? (
          <Card className="border-border/50 max-w-2xl mx-auto">
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground mb-4">Prediction not found.</p>
              <Link href="/history">
                <Button>Back to History</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Risk Assessment Card */}
            <Card className={`border-2 ${result.riskLevel === "High" ? "border-destructive/50 bg-destructive/5" : "border-secondary/50 bg-secondary/5"}`}>
              <CardContent className="pt-8">
                <div className="flex items-start justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      {result.riskLevel === "High" ? (
                        <AlertCircle className="w-8 h-8 text-destructive" />
                      ) : (
                        <CheckCircle className="w-8 h-8 text-secondary" />
                      )}
                      <div>
                        <p className="text-sm text-muted-foreground">Risk Assessment</p>
                        <h2 className="text-3xl font-bold text-foreground">
                          {result.riskLevel === "High" ? "High Risk" : "Low Risk"}
                        </h2>
                      </div>
                    </div>
                    <p className="text-muted-foreground">
                      {result.riskLevel === "High"
                        ? "The model predicts a high risk of lung cancer. Consult with a healthcare professional for further evaluation."
                        : "The model predicts a low risk of lung cancer. Continue with regular health checkups."}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground mb-2">Probability Score</p>
                    <p className="text-5xl font-bold text-accent">{result.riskProbability}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Patient Information */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Patient Information</CardTitle>
                <CardDescription>Demographics and basic health data</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground">Age</p>
                    <p className="text-2xl font-bold text-foreground">{result.age} years</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <p className="text-2xl font-bold text-foreground">Completed</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Smoker Status</p>
                    <p className="text-2xl font-bold text-foreground">{result.smoker === 1 ? "Yes" : "No"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Prediction Date</p>
                    <p className="text-lg font-bold text-foreground">
                      {new Date(result.createdAt).toLocaleDateString("id-ID")}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {result.riskLevel === "High" ? (
                    <>
                      <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                        <p className="font-semibold text-foreground mb-1">Immediate Actions</p>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          <li>Schedule consultation with a pulmonologist</li>
                          <li>Consider CT scan or chest X-ray screening</li>
                          <li>Discuss family history with healthcare provider</li>
                          <li>Avoid smoking and secondhand smoke exposure</li>
                        </ul>
                      </div>
                      <div className="p-4 bg-secondary/10 border border-secondary/20 rounded-lg">
                        <p className="font-semibold text-foreground mb-1">Lifestyle Modifications</p>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          <li>Increase physical activity to 150 minutes per week</li>
                          <li>Maintain healthy BMI (18.5-24.9)</li>
                          <li>Improve diet quality with fruits and vegetables</li>
                          <li>Reduce alcohol consumption</li>
                          <li>Minimize air pollution exposure</li>
                        </ul>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="p-4 bg-secondary/10 border border-secondary/20 rounded-lg">
                        <p className="font-semibold text-foreground mb-1">Continue Healthy Habits</p>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          <li>Maintain regular health checkups</li>
                          <li>Continue avoiding smoking and secondhand smoke</li>
                          <li>Stay physically active</li>
                          <li>Maintain healthy diet and weight</li>
                          <li>Limit alcohol consumption</li>
                        </ul>
                      </div>
                      <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
                        <p className="font-semibold text-foreground mb-1">Preventive Measures</p>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          <li>Annual health screening recommended</li>
                          <li>Monitor for any respiratory symptoms</li>
                          <li>Maintain good air quality at home and work</li>
                          <li>Consider radon testing if applicable</li>
                        </ul>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Important Disclaimer */}
            <Card className="border-border/50 bg-muted/50">
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">
                  <strong>Disclaimer:</strong> This prediction is generated by a machine learning model for informational purposes only. It should not be used as a substitute for professional medical diagnosis or advice. Always consult with qualified healthcare professionals for accurate diagnosis and treatment recommendations.
                </p>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6">
              <Link href="/predict">
                <Button className="gap-2">
                  Make Another Prediction
                </Button>
              </Link>
              <Link href="/history">
                <Button variant="outline">View All Predictions</Button>
              </Link>
              <Button variant="outline" className="gap-2" disabled>
                <Download className="w-4 h-4" />
                Export (Coming Soon)
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
