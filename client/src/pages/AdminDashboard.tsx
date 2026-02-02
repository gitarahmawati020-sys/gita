import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2, AlertCircle, Users, TrendingUp, Activity } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

export default function AdminDashboard() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  
  const { data: stats, isLoading: statsLoading } = trpc.admin.stats.useQuery(undefined, {
    enabled: isAuthenticated && user?.role === "admin",
  });
  
  const { data: allPredictions, isLoading: predictionsLoading } = trpc.admin.allPredictions.useQuery(undefined, {
    enabled: isAuthenticated && user?.role === "admin",
  });

  // Check authorization
  if (!isAuthenticated || user?.role !== "admin") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-red-200 bg-red-50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <CardTitle className="text-red-900">Access Denied</CardTitle>
            </div>
            <CardDescription className="text-red-700">
              You do not have permission to access the admin dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-red-700 mb-4">
              Only administrators can view this page. If you believe this is an error, please contact the system administrator.
            </p>
            <button
              onClick={() => setLocation("/")}
              className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Go to Home
            </button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (statsLoading || predictionsLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-teal-600" />
      </div>
    );
  }

  const chartData = stats
    ? [
        { name: "High Risk", value: stats.highRiskCount, fill: "#ef4444" },
        { name: "Low Risk", value: stats.lowRiskCount, fill: "#22c55e" },
      ]
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-teal-100 rounded-lg">
              <Activity className="h-6 w-6 text-teal-600" />
            </div>
            <h1 className="text-4xl font-bold text-slate-900">
              Admin Dashboard
            </h1>
          </div>
          <p className="text-lg text-slate-600">
            System-wide prediction statistics and monitoring
          </p>
        </div>

        {/* Statistics Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="border-l-4 border-l-teal-500">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-slate-600">
                    Total Predictions
                  </CardTitle>
                  <Users className="h-4 w-4 text-teal-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-slate-900">
                  {stats.totalPredictions}
                </div>
                <p className="text-xs text-slate-500 mt-1">All time predictions</p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-red-500">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-slate-600">
                    High Risk Cases
                  </CardTitle>
                  <TrendingUp className="h-4 w-4 text-red-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-red-600">
                  {stats.highRiskCount}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {stats.totalPredictions > 0 ? ((stats.highRiskCount / stats.totalPredictions) * 100).toFixed(1) : 0}% of total
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-green-500">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-slate-600">
                    Low Risk Cases
                  </CardTitle>
                  <Activity className="h-4 w-4 text-green-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">
                  {stats.lowRiskCount}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {stats.totalPredictions > 0 ? ((stats.lowRiskCount / stats.totalPredictions) * 100).toFixed(1) : 0}% of total
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-blue-500">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-slate-600">
                    Avg Confidence
                  </CardTitle>
                  <Activity className="h-4 w-4 text-blue-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600">
                  {stats.avgConfidence.toFixed(1)}%
                </div>
                <p className="text-xs text-slate-500 mt-1">Model confidence score</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Risk Distribution Pie Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Risk Distribution</CardTitle>
              <CardDescription>
                Breakdown of high vs low risk predictions
              </CardDescription>
            </CardHeader>
            <CardContent>
              {chartData.length > 0 && (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>

          {/* Statistics Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Statistics Summary</CardTitle>
              <CardDescription>
                Key metrics and insights
              </CardDescription>
            </CardHeader>
            <CardContent>
              {stats && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                    <span className="text-sm font-medium text-slate-600">Total Predictions</span>
                    <span className="text-lg font-bold text-slate-900">{stats.totalPredictions}</span>
                  </div>
                  
                  <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                    <span className="text-sm font-medium text-slate-600">High Risk</span>
                    <span className="text-lg font-bold text-red-600">{stats.highRiskCount}</span>
                  </div>
                  
                  <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                    <span className="text-sm font-medium text-slate-600">Low Risk</span>
                    <span className="text-lg font-bold text-green-600">{stats.lowRiskCount}</span>
                  </div>
                  
                  <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                    <span className="text-sm font-medium text-slate-600">Avg Probability</span>
                    <span className="text-lg font-bold text-blue-600">{stats.avgProbability.toFixed(2)}%</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-slate-600">Avg Confidence</span>
                    <span className="text-lg font-bold text-teal-600">{stats.avgConfidence.toFixed(1)}%</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Predictions Table */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Predictions</CardTitle>
            <CardDescription>
              Latest predictions from all users
            </CardDescription>
          </CardHeader>
          <CardContent>
            {allPredictions && allPredictions.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-left py-3 px-4 font-semibold text-slate-900">ID</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900">Age</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900">Risk Level</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900">Probability</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-900">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allPredictions.slice(-15).reverse().map((prediction) => (
                      <tr key={prediction.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                        <td className="py-3 px-4 text-slate-700">#{prediction.id}</td>
                        <td className="py-3 px-4 text-slate-700">{prediction.age}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-1 rounded text-xs font-medium ${
                              prediction.riskLevel === "High"
                                ? "bg-red-100 text-red-800"
                                : "bg-green-100 text-green-800"
                            }`}
                          >
                            {prediction.riskLevel}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-700">{prediction.riskProbability.toFixed(2)}%</td>
                        <td className="py-3 px-4 text-slate-700">
                          {new Date(prediction.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-center py-8 text-slate-600">No predictions yet</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
