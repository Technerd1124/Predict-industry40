import { useState, useCallback } from "react";
import MachineCharts from "@/components/dashboard/MachineCharts";
import SummaryCards from "@/components/dashboard/SummaryCards";
import { generateTimeSeriesData, predict } from "@/lib/machine-data";

export default function Analytics() {
  const [data, setData] = useState(() => generateTimeSeriesData());
  const latest = data[data.length - 1];
  const prediction = predict(latest.temperature, latest.vibration, latest.load, latest.runtime);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Analytics</h2>
      <SummaryCards
        temperature={latest.temperature}
        vibration={latest.vibration}
        load={latest.load}
        runtime={latest.runtime}
        healthScore={prediction.healthScore}
      />
      <MachineCharts data={data} />
    </div>
  );
}
