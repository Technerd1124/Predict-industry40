import { Activity, Cpu, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "./ThemeToggle";

interface NavbarProps {
  onGenerateData: () => void;
  status: "normal" | "warning" | "failure";
}

const statusDot = {
  normal: "bg-success animate-pulse-glow",
  warning: "bg-warning animate-pulse-glow",
  failure: "bg-destructive animate-pulse-glow",
};

export default function Navbar({ onGenerateData, status }: NavbarProps) {
  return (
    <header className="h-14 border-b border-border/50 bg-card/60 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <div className="p-1.5 rounded-lg bg-primary/10">
          <Cpu size={20} className="text-primary" />
        </div>
        <div>
          <h1 className="text-sm font-bold tracking-tight">
            <span className="text-gradient-primary">PredictX</span>{" "}
            <span className="text-muted-foreground font-normal">AI</span>
          </h1>
        </div>
        <div className="hidden sm:flex items-center gap-2 ml-4 px-3 py-1 rounded-full bg-secondary/50 border border-border/50">
          <div className={`w-2 h-2 rounded-full ${statusDot[status]}`} />
          <span className="text-xs text-muted-foreground capitalize">{status === "failure" ? "Critical" : status}</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <Button
          variant="outline"
          size="sm"
          onClick={onGenerateData}
          className="border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/50"
        >
          <RefreshCw size={14} className="mr-2" />
          Generate Data
        </Button>
        <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
          <Activity size={14} className="text-primary" />
          <span className="font-mono">Live</span>
        </div>
      </div>
    </header>
  );
}
