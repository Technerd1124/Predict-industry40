import { useState, useCallback } from "react";
import PredictionPanel from "@/components/dashboard/PredictionPanel";
import StatusPanel from "@/components/dashboard/StatusPanel";
import AIPredictionPanel from "@/components/dashboard/AIPredictionPanel";
import EnhancedStatusPanel from "@/components/dashboard/EnhancedStatusPanel";
import { generateTimeSeriesData, predict, getMaintenanceSuggestions } from "@/lib/machine-data";
import { apiService, type PredictionResponse } from "@/lib/api";

export default function Predictions() {
  const [data] = useState(() => generateTimeSeriesData());
  const latest = data[data.length - 1];
  const [prediction, setPrediction] = useState(() =>
    predict(latest.temperature, latest.vibration, latest.load, latest.runtime)
  );
  const [aiPrediction, setAiPrediction] = useState<PredictionResponse | null>(null);

  const handlePredict = useCallback(async (temp: number, vib: number, load: number, runtime: number) => {
    // Local prediction (rule-based)
    setPrediction(predict(temp, vib, load, runtime));
    
    // Try to get ML prediction from API
    try {
      const response = await apiService.post('/predict', {
        machine_id: 'MCH-001',
        temperature: temp,
        vibration: vib,
        load: load,
        runtime: runtime,
        use_ml: true
      });
      setAiPrediction(response.data);
    } catch (error) {
      console.error('Failed to get AI prediction:', error);
      // Fallback to local prediction
      setAiPrediction(null);
    }
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">AI-Powered Predictions</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Prediction Input */}
        <div className="lg:col-span-1">
          <PredictionPanel
            onPredict={handlePredict}
            defaultValues={{
              temperature: Math.round(latest.temperature),
              vibration: parseFloat(latest.vibration.toFixed(1)),
              load: Math.round(latest.load),
              runtime: Math.round(latest.runtime),
            }}
          />
        </div>

        {/* Status Display */}
        <div className="lg:col-span-2">
          {aiPrediction ? (
            <EnhancedStatusPanel prediction={aiPrediction.prediction} />
          ) : (
            <StatusPanel prediction={prediction} />
          )}
        </div>
      </div>

      {/* AI Controls and Insights */}
      <AIPredictionPanel onPredictionUpdate={setAiPrediction} />
    </div>
  );
}
