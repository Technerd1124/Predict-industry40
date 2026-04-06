import { useCallback, useState, useEffect } from "react";
import SummaryCards from "@/components/dashboard/SummaryCards";
import MachineCharts from "@/components/dashboard/MachineCharts";
import StatusPanel from "@/components/dashboard/StatusPanel";
import PredictionPanel from "@/components/dashboard/PredictionPanel";
import MaintenancePanel from "@/components/dashboard/MaintenancePanel";
import MachineSelector from "@/components/dashboard/MachineSelector";
import { apiService, type PredictionResponse, type MachineReading } from "@/lib/api";
import { predict, getMaintenanceSuggestions } from "@/lib/machine-data";

interface IndexProps {
  data: MachineReading[];
  prediction: PredictionResponse;
  suggestions: string[];
}

export default function Index({ data: initialData, prediction: initialPrediction, suggestions: initialSuggestions }: IndexProps) {
  const [selectedMachine, setSelectedMachine] = useState('MCH-001');
  const [data, setData] = useState(initialData);
  const [prediction, setPrediction] = useState(initialPrediction);
  const [suggestions, setSuggestions] = useState(initialSuggestions);
  const [isPredicting, setIsPredicting] = useState(false);
  
  const latest = data[data.length - 1];

  // Update local state when props change (when generate data is clicked)
  useEffect(() => {
    setData(initialData);
    // Recalculate prediction and suggestions for new data
    const newLatest = initialData[initialData.length - 1];
    if (newLatest) {
      const newPrediction = predict(newLatest.temperature, newLatest.vibration, newLatest.load, newLatest.runtime);
      const newSuggestions = getMaintenanceSuggestions(newLatest.temperature, newLatest.vibration, newLatest.load, newLatest.runtime);
      
      // Convert to API format
      const apiPrediction: PredictionResponse = {
        machine_id: selectedMachine,
        timestamp: new Date().toISOString(),
        input_parameters: {
          temperature: newLatest.temperature,
          vibration: newLatest.vibration,
          load: newLatest.load,
          runtime: newLatest.runtime
        },
        prediction: {
          status: newPrediction.status,
          health_score: newPrediction.healthScore,
          failure_probability: Math.max(0, 100 - newPrediction.healthScore),
          message: newPrediction.message,
          probabilities: {
            normal: newPrediction.status === 'normal' ? 80 : newPrediction.status === 'warning' ? 20 : 5,
            warning: newPrediction.status === 'warning' ? 60 : newPrediction.status === 'normal' ? 15 : 25,
            failure: newPrediction.status === 'failure' ? 70 : newPrediction.status === 'warning' ? 20 : 5
          }
        },
        maintenance_suggestions: newSuggestions,
        alert_sent: newPrediction.status === 'failure'
      };
      
      setPrediction(apiPrediction);
      setSuggestions(newSuggestions);
    }
  }, [initialData, selectedMachine]);

  const handlePredict = useCallback(async (temp: number, vib: number, load: number, runtime: number) => {
    setIsPredicting(true);
    try {
      const result = await apiService.predict({
        machine_id: selectedMachine,
        temperature: temp,
        vibration: vib,
        load: load,
        runtime: runtime
      });
      
      setPrediction(result);
      setSuggestions(result.maintenance_suggestions);
    } catch (error) {
      console.error('Prediction failed:', error);
    } finally {
      setIsPredicting(false);
    }
  }, [selectedMachine]);

  // Auto-predict when machine changes
  useEffect(() => {
    if (latest) {
      handlePredict(latest.temperature, latest.vibration, latest.load, latest.runtime);
    }
  }, [selectedMachine]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3">
          <SummaryCards
            temperature={latest.temperature}
            vibration={latest.vibration}
            load={latest.load}
            runtime={latest.runtime}
            healthScore={prediction.prediction.health_score}
          />
        </div>
        <div>
          <MachineSelector 
            selectedMachine={selectedMachine}
            onMachineChange={setSelectedMachine}
          />
        </div>
      </div>

      <StatusPanel prediction={prediction.prediction} />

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
          isPredicting={isPredicting}
        />
        <MaintenancePanel suggestions={suggestions} />
      </div>
    </div>
  );
}
