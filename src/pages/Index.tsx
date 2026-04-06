import { useState, useCallback } from "react";
import SummaryCards from "@/components/dashboard/SummaryCards";
import MachineCharts from "@/components/dashboard/MachineCharts";
import StatusPanel from "@/components/dashboard/StatusPanel";
import PredictionPanel from "@/components/dashboard/PredictionPanel";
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

  const handlePredict = useCallback((temp: number, vib: number, load: number, runtime: number) => {
    setPrediction(predict(temp, vib, load, runtime));
    setSuggestions(getMaintenanceSuggestions(temp, vib, load, runtime));
  }, []);

  return (
    <div className="space-y-6">
      <SummaryCards
        temperature={latest.temperature}
        vibration={latest.vibration}
        load={latest.load}
        runtime={latest.runtime}
        healthScore={prediction.healthScore}
      />

      <StatusPanel prediction={prediction} />

      <MachineCharts data={data} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <PredictionPanel
          onPredict={handlePredict}
          defaultValues={{
            temperature: Math.round(latest.temperature),
            vibration: parseFloat(latest.vibration.toFixed(1)),
            load: Math.round(latest.load),
            runtime: Math.round(latest.runtime),
          }}
        />
        <MaintenancePanel suggestions={suggestions} />
      </div>
    </div>
  );
}
