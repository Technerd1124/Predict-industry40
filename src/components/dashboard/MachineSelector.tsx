import { useState, useEffect } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cpu, Settings } from "lucide-react";

interface Machine {
  id: string;
  name: string;
  type: string;
}

interface MachineSelectorProps {
  selectedMachine: string;
  onMachineChange: (machineId: string) => void;
}

export default function MachineSelector({ selectedMachine, onMachineChange }: MachineSelectorProps) {
  const [machines, setMachines] = useState<Machine[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMachines = async () => {
      try {
        const response = await fetch('http://localhost:5000/machines');
        if (response.ok) {
          const data = await response.json();
          setMachines(data);
        }
      } catch (error) {
        console.error('Error fetching machines:', error);
        // Fallback to mock data if API is not available
        setMachines([
          { id: 'MCH-001', name: 'Primary Production Line A', type: 'CNC Machine' },
          { id: 'MCH-002', name: 'Secondary Production Line B', type: 'Lathe' },
          { id: 'MCH-003', name: 'Packaging Unit 1', type: 'Conveyor System' },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchMachines();
  }, []);

  const selectedMachineData = machines.find(m => m.id === selectedMachine);

  return (
    <Card className="bg-card/50 border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <Cpu size={16} className="text-primary" />
          Machine Selection
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm text-muted-foreground">Select Machine</label>
          <Select value={selectedMachine} onValueChange={onMachineChange} disabled={loading}>
            <SelectTrigger className="bg-background/50 border-border/50">
              <SelectValue placeholder="Choose a machine..." />
            </SelectTrigger>
            <SelectContent>
              {machines.map((machine) => (
                <SelectItem key={machine.id} value={machine.id}>
                  <div className="flex flex-col items-start">
                    <span className="font-medium">{machine.name}</span>
                    <span className="text-xs text-muted-foreground">{machine.id}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {selectedMachineData && (
          <div className="space-y-3 p-3 bg-background/30 rounded-lg border border-border/30">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Machine ID</span>
              <Badge variant="outline" className="font-mono text-xs">
                {selectedMachineData.id}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Name</span>
              <span className="text-sm text-muted-foreground max-w-[200px] truncate">
                {selectedMachineData.name}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Type</span>
              <div className="flex items-center gap-1">
                <Settings size={12} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {selectedMachineData.type}
                </span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
