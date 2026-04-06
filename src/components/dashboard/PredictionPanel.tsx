import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { BrainCircuit } from "lucide-react";

interface PredictionPanelProps {
  onPredict: (temp: number, vib: number, load: number, runtime: number) => void;
  defaultValues: { temperature: number; vibration: number; load: number; runtime: number };
  isPredicting?: boolean;
}

export default function PredictionPanel({ onPredict, defaultValues, isPredicting = false }: PredictionPanelProps) {
  const [temp, setTemp] = useState(defaultValues.temperature);
  const [vib, setVib] = useState(defaultValues.vibration);
  const [load, setLoad] = useState(defaultValues.load);
  const [runtime, setRuntime] = useState(defaultValues.runtime);

  const sliders = [
    { label: "Temperature", value: temp, set: setTemp, min: 20, max: 120, unit: "°C" },
    { label: "Vibration", value: vib, set: setVib, min: 0, max: 10, unit: "mm/s", step: 0.1 },
    { label: "Load", value: load, set: setLoad, min: 0, max: 100, unit: "%" },
    { label: "Runtime", value: runtime, set: setRuntime, min: 0, max: 1200, unit: "hrs" },
  ];

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-6">
        <BrainCircuit size={20} className="text-primary" />
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">AI Prediction</h3>
      </div>
      <div className="space-y-5">
        {sliders.map((s) => (
          <div key={s.label}>
            <div className="flex justify-between text-xs mb-2">
              <span className="text-muted-foreground">{s.label}</span>
              <span className="font-mono font-semibold text-foreground">
                {s.step ? s.value.toFixed(1) : Math.round(s.value)} {s.unit}
              </span>
            </div>
            <Slider
              value={[s.value]}
              min={s.min}
              max={s.max}
              step={s.step ?? 1}
              onValueChange={([v]) => s.set(v)}
              className="cursor-pointer"
            />
          </div>
        ))}
      </div>
      <Button
        onClick={() => onPredict(temp, vib, load, runtime)}
        disabled={isPredicting}
        className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
      >
        <BrainCircuit size={16} className="mr-2" />
        {isPredicting ? "Processing..." : "Run Prediction"}
      </Button>
    </div>
  );
}
