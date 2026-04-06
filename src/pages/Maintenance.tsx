import { useState } from "react";
import MaintenancePanel from "@/components/dashboard/MaintenancePanel";
import { generateTimeSeriesData, getMaintenanceSuggestions } from "@/lib/machine-data";

export default function Maintenance() {
  const [data] = useState(() => generateTimeSeriesData());
  const latest = data[data.length - 1];
  const suggestions = getMaintenanceSuggestions(latest.temperature, latest.vibration, latest.load, latest.runtime);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Maintenance</h2>
      <MaintenancePanel suggestions={suggestions} />
    </div>
  );
}
