import { useState, useCallback } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import Navbar from "@/components/dashboard/Navbar";
import SummaryCards from "@/components/dashboard/SummaryCards";
import MachineCharts from "@/components/dashboard/MachineCharts";
import PredictionPanel from "@/components/dashboard/PredictionPanel";
import StatusPanel from "@/components/dashboard/StatusPanel";
import MaintenancePanel from "@/components/dashboard/MaintenancePanel";
import { generateTimeSeriesData, predict, getMaintenanceSuggestions, type PredictionResult } from "@/lib/machine-data";

export default function Index() {
  const [data, setData] = useState(() => generateTimeSeriesData());

  const latest = data[data.length - 1];

  const [prediction, setPrediction] = useState<PredictionResult>(() =>
    predict(latest.temperature, latest.vibration, latest.load, latest.runtime)
  );

  const [suggestions, setSuggestions] = useState(() =>
    getMaintenanceSuggestions(latest.temperature, latest.vibration, latest.load, latest.runtime)
  );

  const handleGenerate = useCallback(() => {
    const newData = generateTimeSeriesData();
    setData(newData);
    const l = newData[newData.length - 1];
    setPrediction(predict(l.temperature, l.vibration, l.load, l.runtime));
    setSuggestions(getMaintenanceSuggestions(l.temperature, l.vibration, l.load, l.runtime));
  }, []);

  const handlePredict = useCallback((temp: number, vib: number, load: number, runtime: number) => {
    setPrediction(predict(temp, vib, load, runtime));
    setSuggestions(getMaintenanceSuggestions(temp, vib, load, runtime));
  }, []);

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <DashboardSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Navbar onGenerateData={handleGenerate} status={prediction.status} />
          <div className="flex items-center border-b border-border/30 px-4 h-10 lg:hidden">
            <SidebarTrigger />
          </div>
          <main className="flex-1 p-4 md:p-6 space-y-6 grid-pattern overflow-auto">
            <SummaryCards
              temperature={latest.temperature}
              vibration={latest.vibration}
              load={latest.load}
              runtime={latest.runtime}
              healthScore={prediction.healthScore}
            />

            <MachineCharts data={data} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <PredictionPanel
                onPredict={handlePredict}
                defaultValues={{
                  temperature: Math.round(latest.temperature),
                  vibration: parseFloat(latest.vibration.toFixed(1)),
                  load: Math.round(latest.load),
                  runtime: Math.round(latest.runtime),
                }}
              />
              <StatusPanel prediction={prediction} />
              <MaintenancePanel suggestions={suggestions} />
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
