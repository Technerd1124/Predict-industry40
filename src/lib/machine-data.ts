export interface MachineReading {
  time: string;
  temperature: number;
  vibration: number;
  load: number;
  runtime: number;
}

export interface PredictionResult {
  status: "normal" | "warning" | "failure";
  healthScore: number;
  message: string;
}

export function generateTimeSeriesData(count = 24): MachineReading[] {
  const data: MachineReading[] = [];
  for (let i = 0; i < count; i++) {
    data.push({
      time: `${String(i).padStart(2, "0")}:00`,
      temperature: 55 + Math.random() * 35 + Math.sin(i / 3) * 10,
      vibration: 1.5 + Math.random() * 4.5 + Math.cos(i / 4) * 1.5,
      load: 40 + Math.random() * 50 + Math.sin(i / 5) * 15,
      runtime: 100 + i * 42 + Math.random() * 20,
    });
  }
  return data;
}

export function predict(temp: number, vib: number, load: number, runtime: number): PredictionResult {
  // Simple heuristic scoring
  let score = 100;
  if (temp > 85) score -= (temp - 85) * 2;
  if (temp > 95) score -= (temp - 95) * 3;
  if (vib > 4) score -= (vib - 4) * 8;
  if (vib > 6) score -= (vib - 6) * 12;
  if (load > 80) score -= (load - 80) * 1.5;
  if (load > 90) score -= (load - 90) * 3;
  if (runtime > 800) score -= (runtime - 800) * 0.02;

  score = Math.max(0, Math.min(100, Math.round(score)));

  if (score >= 70) return { status: "normal", healthScore: score, message: "All systems operating within normal parameters." };
  if (score >= 40) return { status: "warning", healthScore: score, message: "Anomalous readings detected. Preventive maintenance recommended." };
  return { status: "failure", healthScore: score, message: "Critical failure risk! Immediate inspection required." };
}

export function getMaintenanceSuggestions(temp: number, vib: number, load: number, runtime: number): string[] {
  const suggestions: string[] = [];
  if (temp > 80) suggestions.push("Check motor temperature – cooling system may need inspection");
  if (vib > 4) suggestions.push("Inspect vibration imbalance – bearings may be worn");
  if (load > 85) suggestions.push("Reduce load – operating near maximum capacity");
  if (runtime > 600) suggestions.push("Schedule preventive maintenance – extended runtime detected");
  if (temp > 90 && vib > 5) suggestions.push("Emergency shutdown recommended – compound stress detected");
  if (suggestions.length === 0) suggestions.push("No immediate maintenance required – system healthy");
  return suggestions;
}
