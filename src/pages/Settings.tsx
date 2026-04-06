import { Settings as SettingsIcon, Bell, Mail, Shield } from "lucide-react";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function Settings() {
  const { toast } = useToast();
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [alertEmail, setAlertEmail] = useState("");

  const handleSave = () => {
    toast({ title: "Settings saved", description: "Your preferences have been updated." });
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <h2 className="text-xl font-bold">Settings</h2>

      <div className="glass-card p-6 space-y-6">
        <div className="flex items-center gap-2 mb-2">
          <Bell size={18} className="text-primary" />
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Notifications</h3>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <Label className="text-sm font-medium">Email Notifications</Label>
            <p className="text-xs text-muted-foreground mt-1">Receive email alerts when system is at failure risk</p>
          </div>
          <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center gap-2">
            <Mail size={14} /> Alert Recipient Email
          </Label>
          <Input
            type="email"
            placeholder="admin@company.com"
            value={alertEmail}
            onChange={(e) => setAlertEmail(e.target.value)}
            className="bg-secondary/50"
          />
          <p className="text-xs text-muted-foreground">Email address to receive critical failure alerts</p>
        </div>

        <Button onClick={handleSave} className="bg-primary text-primary-foreground hover:bg-primary/90">
          Save Settings
        </Button>
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Shield size={18} className="text-primary" />
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">System Info</h3>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Version</span>
            <p className="font-mono font-semibold">v1.0.0</p>
          </div>
          <div>
            <span className="text-muted-foreground">Model</span>
            <p className="font-mono font-semibold">PredictX AI v2</p>
          </div>
        </div>
      </div>
    </div>
  );
}
