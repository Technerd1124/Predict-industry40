import { useState, useCallback } from "react";
import PredictionPanel from "@/components/dashboard/PredictionPanel";
import StatusPanel from "@/components/dashboard/StatusPanel";
import { generateTimeSeriesData, predict, getMaintenanceSuggestions } from "@/lib/machine-data";

export default function Predictions() {
  const [data] = useState(() => generateTimeSeriesData());
  const latest = data[data.length - 1];
  const [prediction, setPrediction] = useState(() =>
    predict(latest.temperature, latest.vibration, latest.load, latest.runtime)
  );

  const handlePredict = useCallback((temp: number, vib: number, load: number, runtime: number) => {
    setPrediction(predict(temp, vib, load, runtime));
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">AI Predictions</h2>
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
        <StatusPanel prediction={prediction} />
      </div>
    </div>
  );
}
