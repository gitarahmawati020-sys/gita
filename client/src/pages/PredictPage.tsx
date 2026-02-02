import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { ArrowLeft, Loader2, RotateCcw } from "lucide-react";

export default function PredictPage() {
  const { user, isAuthenticated } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    age: 50,
    gender: 0,
    educationYears: 12,
    incomeLevel: 3,
    smoker: 0,
    smokingYears: 0,
    cigarettesPerDay: 0,
    packYears: 0,
    passiveSmoking: 0,
    airPollutionIndex: 50,
    occupationalExposure: 0,
    radonExposure: 0,
    familyHistoryCancer: 0,
    copd: 0,
    asthma: 0,
    previousTb: 0,
    chronicCough: 0,
    chestPain: 0,
    shortnessOfBreath: 0,
    fatigue: 0,
    bmi: 25,
    oxygenSaturation: 95,
    fev1X10: 80,
    crpLevel: 5,
    xrayAbnormal: 0,
    exerciseHoursPerWeek: 3,
    dietQuality: 3,
    alcoholUnitsPerWeek: 5,
    healthcareAccess: 3,
  });

  const predictMutation = trpc.prediction.predict.useMutation({
    onSuccess: (data) => {
      toast.success("Prediction created successfully!");
      window.location.href = `/result/${data.id}`;
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create prediction");
    },
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-accent/5">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Access Denied</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">You must sign in to make predictions.</p>
            <Link href="/">
              <Button variant="outline" className="w-full">Back to Home</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleInputChange = (field: string, value: number | string) => {
    const numValue = typeof value === "string" ? parseInt(value) || 0 : value;
    setFormData(prev => {
      const updated = {
        ...prev,
        [field]: numValue,
      };
      if (field === "cigarettesPerDay" || field === "smokingYears") {
        const cigarettes = updated.cigarettesPerDay || 0;
        const years = updated.smokingYears || 0;
        updated.packYears = Math.floor((cigarettes * years) / 20);
      }
      return updated;
    });
  };

  const handleReset = () => {
    setFormData({
      age: 50,
      gender: 0,
      educationYears: 12,
      incomeLevel: 3,
      smoker: 0,
      smokingYears: 0,
      cigarettesPerDay: 0,
      packYears: 0,
      passiveSmoking: 0,
      airPollutionIndex: 50,
      occupationalExposure: 0,
      radonExposure: 0,
      familyHistoryCancer: 0,
      copd: 0,
      asthma: 0,
      previousTb: 0,
      chronicCough: 0,
      chestPain: 0,
      shortnessOfBreath: 0,
      fatigue: 0,
      bmi: 25,
      oxygenSaturation: 95,
      fev1X10: 80,
      crpLevel: 5,
      xrayAbnormal: 0,
      exerciseHoursPerWeek: 3,
      dietQuality: 3,
      alcoholUnitsPerWeek: 5,
      healthcareAccess: 3,
    });
    toast.success("Form reset to defaults");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await predictMutation.mutateAsync(formData as any);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      {/* Header */}
      <div className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container py-4 flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-foreground">Patient Data Input</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-12">
        <div className="max-w-5xl mx-auto">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Enter patient information to generate a risk assessment</CardTitle>
              <CardDescription>Complete all 29 health features for accurate prediction</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Demographics */}
                <div className="space-y-4">
                  <h3 className="text-base font-semibold text-foreground border-b border-border/50 pb-2">Demographics</h3>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="age">Age</Label>
                      <Input id="age" type="number" min="18" max="120" value={formData.age || 50} onChange={(e) => handleInputChange("age", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="gender">Gender</Label>
                      <Select value={formData.gender.toString()} onValueChange={(v) => handleInputChange("gender", v)}>
                        <SelectTrigger id="gender"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">Female</SelectItem>
                          <SelectItem value="1">Male</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="education">Education Years</Label>
                      <Input id="education" type="number" min="0" max="25" value={formData.educationYears || 12} onChange={(e) => handleInputChange("educationYears", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="income">Income Level</Label>
                      <Select value={formData.incomeLevel.toString()} onValueChange={(v) => handleInputChange("incomeLevel", v)}>
                        <SelectTrigger id="income"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">Very Low</SelectItem>
                          <SelectItem value="2">Low</SelectItem>
                          <SelectItem value="3">Medium</SelectItem>
                          <SelectItem value="4">High</SelectItem>
                          <SelectItem value="5">Very High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Smoking History */}
                <div className="space-y-4">
                  <h3 className="text-base font-semibold text-foreground border-b border-border/50 pb-2">Smoking History</h3>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="smoker">Smoker Status</Label>
                      <Select value={formData.smoker.toString()} onValueChange={(v) => handleInputChange("smoker", v)}>
                        <SelectTrigger id="smoker"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">Never</SelectItem>
                          <SelectItem value="1">Ever/Current</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="smokingYears">Smoking Years</Label>
                      <Input id="smokingYears" type="number" min="0" max="70" value={formData.smokingYears || 0} onChange={(e) => handleInputChange("smokingYears", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cigarettes">Cigarettes/Day</Label>
                      <Input id="cigarettes" type="number" min="0" max="100" value={formData.cigarettesPerDay || 0} onChange={(e) => handleInputChange("cigarettesPerDay", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="packYears">Pack-Years</Label>
                      <div className="p-3 bg-muted/50 rounded-md border border-border/50">
                        <p className="text-sm font-medium text-foreground">{formData.packYears || 0}</p>
                        <p className="text-xs text-muted-foreground mt-1">Auto-calculated: ({formData.cigarettesPerDay || 0} cigarettes/day × {formData.smokingYears || 0} years) ÷ 20</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="passiveSmoking">Passive Smoking Exposure</Label>
                    <Select value={formData.passiveSmoking.toString()} onValueChange={(v) => handleInputChange("passiveSmoking", v)}>
                      <SelectTrigger id="passiveSmoking"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">No</SelectItem>
                        <SelectItem value="1">Yes</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Environmental & Occupational */}
                <div className="space-y-4">
                  <h3 className="text-base font-semibold text-foreground border-b border-border/50 pb-2">Environmental & Occupational</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="airPollution">Air Pollution Index</Label>
                      <Input id="airPollution" type="number" min="0" max="500" value={formData.airPollutionIndex || 50} onChange={(e) => handleInputChange("airPollutionIndex", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="occupational">Occupational Exposure</Label>
                      <Select value={formData.occupationalExposure.toString()} onValueChange={(v) => handleInputChange("occupationalExposure", v)}>
                        <SelectTrigger id="occupational"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">No</SelectItem>
                          <SelectItem value="1">Yes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="radon">Radon Exposure</Label>
                      <Select value={formData.radonExposure.toString()} onValueChange={(v) => handleInputChange("radonExposure", v)}>
                        <SelectTrigger id="radon"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">No</SelectItem>
                          <SelectItem value="1">Yes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Medical History */}
                <div className="space-y-4">
                  <h3 className="text-base font-semibold text-foreground border-b border-border/50 pb-2">Medical History</h3>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="familyHistory">Family History Cancer</Label>
                      <Select value={formData.familyHistoryCancer.toString()} onValueChange={(v) => handleInputChange("familyHistoryCancer", v)}>
                        <SelectTrigger id="familyHistory"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">No</SelectItem>
                          <SelectItem value="1">Yes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="copd">COPD</Label>
                      <Select value={formData.copd.toString()} onValueChange={(v) => handleInputChange("copd", v)}>
                        <SelectTrigger id="copd"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">No</SelectItem>
                          <SelectItem value="1">Yes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="asthma">Asthma</Label>
                      <Select value={formData.asthma.toString()} onValueChange={(v) => handleInputChange("asthma", v)}>
                        <SelectTrigger id="asthma"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">No</SelectItem>
                          <SelectItem value="1">Yes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="previousTb">Previous TB</Label>
                      <Select value={formData.previousTb.toString()} onValueChange={(v) => handleInputChange("previousTb", v)}>
                        <SelectTrigger id="previousTb"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">No</SelectItem>
                          <SelectItem value="1">Yes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Symptoms */}
                <div className="space-y-4">
                  <h3 className="text-base font-semibold text-foreground border-b border-border/50 pb-2">Symptoms</h3>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="chronicCough">Chronic Cough</Label>
                      <Select value={formData.chronicCough.toString()} onValueChange={(v) => handleInputChange("chronicCough", v)}>
                        <SelectTrigger id="chronicCough"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">No</SelectItem>
                          <SelectItem value="1">Yes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="chestPain">Chest Pain</Label>
                      <Select value={formData.chestPain.toString()} onValueChange={(v) => handleInputChange("chestPain", v)}>
                        <SelectTrigger id="chestPain"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">No</SelectItem>
                          <SelectItem value="1">Yes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="shortness">Shortness of Breath</Label>
                      <Select value={formData.shortnessOfBreath.toString()} onValueChange={(v) => handleInputChange("shortnessOfBreath", v)}>
                        <SelectTrigger id="shortness"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">No</SelectItem>
                          <SelectItem value="1">Yes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="fatigue">Fatigue</Label>
                      <Select value={formData.fatigue.toString()} onValueChange={(v) => handleInputChange("fatigue", v)}>
                        <SelectTrigger id="fatigue"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">No</SelectItem>
                          <SelectItem value="1">Yes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Physical Measurements */}
                <div className="space-y-4">
                  <h3 className="text-base font-semibold text-foreground border-b border-border/50 pb-2">Physical Measurements</h3>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="bmi">BMI</Label>
                      <Input id="bmi" type="number" min="10" max="60" value={formData.bmi || 25} onChange={(e) => handleInputChange("bmi", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="oxygen">O2 Saturation (%)</Label>
                      <Input id="oxygen" type="number" min="50" max="100" value={formData.oxygenSaturation || 95} onChange={(e) => handleInputChange("oxygenSaturation", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="fev1">FEV1 (x10)</Label>
                      <Input id="fev1" type="number" min="0" max="200" value={formData.fev1X10 || 80} onChange={(e) => handleInputChange("fev1X10", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="crp">CRP Level</Label>
                      <Input id="crp" type="number" min="0" max="500" value={formData.crpLevel || 5} onChange={(e) => handleInputChange("crpLevel", e.target.value)} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="xray">X-ray Abnormal</Label>
                    <Select value={formData.xrayAbnormal.toString()} onValueChange={(v) => handleInputChange("xrayAbnormal", v)}>
                      <SelectTrigger id="xray"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">Normal</SelectItem>
                        <SelectItem value="1">Abnormal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Lifestyle */}
                <div className="space-y-4">
                  <h3 className="text-base font-semibold text-foreground border-b border-border/50 pb-2">Lifestyle</h3>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="exercise">Exercise Hours/Week</Label>
                      <Input id="exercise" type="number" min="0" max="50" value={formData.exerciseHoursPerWeek || 3} onChange={(e) => handleInputChange("exerciseHoursPerWeek", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="diet">Diet Quality</Label>
                      <Select value={formData.dietQuality.toString()} onValueChange={(v) => handleInputChange("dietQuality", v)}>
                        <SelectTrigger id="diet"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">Very Poor</SelectItem>
                          <SelectItem value="2">Poor</SelectItem>
                          <SelectItem value="3">Fair</SelectItem>
                          <SelectItem value="4">Good</SelectItem>
                          <SelectItem value="5">Excellent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="alcohol">Alcohol Units/Week</Label>
                      <Input id="alcohol" type="number" min="0" max="50" value={formData.alcoholUnitsPerWeek || 5} onChange={(e) => handleInputChange("alcoholUnitsPerWeek", e.target.value)} />
                    </div>
                  <div className="space-y-2">
                    <Label htmlFor="healthcare">Healthcare Access</Label>
                    <Select value={formData.healthcareAccess.toString()} onValueChange={(v) => handleInputChange("healthcareAccess", v)}>
                      <SelectTrigger id="healthcare"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Very Limited</SelectItem>
                        <SelectItem value="2">Limited</SelectItem>
                        <SelectItem value="3">Moderate</SelectItem>
                        <SelectItem value="4">Good</SelectItem>
                        <SelectItem value="5">Excellent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  </div>
                </div>

                {/* Submit Buttons */}
                <div className="flex gap-4 pt-6 border-t border-border/50">
                  <Button type="submit" size="lg" disabled={isLoading || predictMutation.isPending} className="flex-1 gap-2">
                    {isLoading || predictMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      "Make Prediction"
                    )}
                  </Button>
                  <Button type="button" variant="outline" size="lg" onClick={handleReset} className="gap-2">
                    <RotateCcw className="w-4 h-4" />
                    Reset
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
