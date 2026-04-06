import { useState, useCallback } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import Navbar from "@/components/dashboard/Navbar";
import Index from "./pages/Index";
import Analytics from "./pages/Analytics";
import Predictions from "./pages/Predictions";
import Alerts from "./pages/Alerts";
import Maintenance from "./pages/Maintenance";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import { generateTimeSeriesData, predict, getMaintenanceSuggestions } from "@/lib/machine-data";
import { apiService, type PredictionResponse, type MachineReading } from "@/lib/api";

const queryClient = new QueryClient();

function AppContent() {
  const [data, setData] = useState(() => generateTimeSeriesData());
  const latest = data[data.length - 1];
  const prediction = predict(latest.temperature, latest.vibration, latest.load, latest.runtime);
  const suggestions = getMaintenanceSuggestions(latest.temperature, latest.vibration, latest.load, latest.runtime);

  // Convert to new API structure for initial data
  const initialPrediction: PredictionResponse = {
    machine_id: 'MCH-001',
    timestamp: new Date().toISOString(),
    input_parameters: {
      temperature: latest.temperature,
      vibration: latest.vibration,
      load: latest.load,
      runtime: latest.runtime
    },
    prediction: {
      status: prediction.status,
      health_score: prediction.healthScore,
      failure_probability: Math.max(0, 100 - prediction.healthScore),
      message: prediction.message,
      probabilities: {
        normal: prediction.status === 'normal' ? 80 : prediction.status === 'warning' ? 20 : 5,
        warning: prediction.status === 'warning' ? 60 : prediction.status === 'normal' ? 15 : 25,
        failure: prediction.status === 'failure' ? 70 : prediction.status === 'warning' ? 20 : 5
      }
    },
    maintenance_suggestions: suggestions,
    alert_sent: prediction.status === 'failure'
  };

  const handleGenerate = useCallback(() => {
    setData(generateTimeSeriesData());
  }, []);

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <DashboardSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Navbar onGenerateData={handleGenerate} status={prediction.status} />
          <div className="flex items-center border-b border-border/30 px-4 h-10">
            <SidebarTrigger />
          </div>
          <main className="flex-1 p-4 md:p-6 grid-pattern overflow-auto">
            <Routes>
              <Route path="/" element={<Index data={data} prediction={initialPrediction} suggestions={suggestions} />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/predictions" element={<Predictions />} />
              <Route path="/alerts" element={<Alerts />} />
              <Route path="/maintenance" element={<Maintenance />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
