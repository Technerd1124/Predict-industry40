export interface MachineData {
  machine_id: string;
  temperature: number;
  vibration: number;
  load: number;
  runtime: number;
}

export interface MachineReading {
  time: string;
  temperature: number;
  vibration: number;
  load: number;
  runtime: number;
}

export interface PredictionResponse {
  machine_id: string;
  timestamp: string;
  input_parameters: {
    temperature: number;
    vibration: number;
    load: number;
    runtime: number;
  };
  prediction: {
    status: "normal" | "warning" | "failure";
    health_score: number;
    failure_probability: number;
    message: string;
    probabilities: {
      normal: number;
      warning: number;
      failure: number;
    };
  };
  maintenance_suggestions: string[];
  alert_sent: boolean;
}

export interface Machine {
  id: string;
  name: string;
  type: string;
}

const API_BASE_URL = 'http://localhost:5000';

import { toast } from 'sonner';

class ApiService {
  async predict(machineData: MachineData): Promise<PredictionResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(machineData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Prediction failed');
      }

      const result = await response.json();
      
      console.log('📊 API Response:', result);
      
      // Show toast notification for critical or warning status
      if (result.prediction.status === 'failure' || result.prediction.status === 'warning') {
        console.log('🔔 Triggering toast notification for:', result.prediction.status);
        this.showEmailToast(result.prediction.status, result.machine_id, result.alert_sent);
      } else {
        console.log('ℹ️ No notification needed for status:', result.prediction.status);
      }
      
      return result;
    } catch (error) {
      console.error('API Error:', error);
      // Fallback to client-side prediction if backend is unavailable
      const fallbackResult = this.getFallbackPrediction(machineData);
      if (fallbackResult.prediction.status === 'failure' || fallbackResult.prediction.status === 'warning') {
        this.showEmailToast(fallbackResult.prediction.status, fallbackResult.machine_id, false);
      }
      return fallbackResult;
    }
  }

  private showEmailToast(status: string, machineId: string, emailSent: boolean): void {
    console.log('🔔 showEmailToast called:', { status, machineId, emailSent });
    
    const isCritical = status === 'failure';
    const isWarning = status === 'warning';
    
    if (isCritical) {
      console.log('🚨 Showing critical toast for machine:', machineId);
      toast.error(
        `🚨 CRITICAL: Machine ${machineId} Failure Risk`,
        {
          description: emailSent 
            ? 'Email alert sent - Immediate action required'
            : 'Immediate action required - Email service unavailable',
          duration: 8000,
          action: {
            label: 'View Details',
            onClick: () => console.log('Check machine details for critical alert'),
          },
        }
      );
    } else if (isWarning) {
      console.log('⚠️ Showing warning toast for machine:', machineId);
      toast.warning(
        `⚠️ WARNING: Machine ${machineId} Needs Attention`,
        {
          description: emailSent
            ? 'Email alert sent - Preventive maintenance recommended'
            : 'Preventive maintenance recommended - Email service unavailable',
          duration: 6000,
        }
      );
    }
  }

  async getMachines(): Promise<Machine[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/machines`);
      if (!response.ok) {
        throw new Error('Failed to fetch machines');
      }
      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      // Fallback machines
      return [
        { id: 'MCH-001', name: 'Primary Production Line A', type: 'CNC Machine' },
        { id: 'MCH-002', name: 'Secondary Production Line B', type: 'Lathe' },
        { id: 'MCH-003', name: 'Packaging Unit 1', type: 'Conveyor System' },
        { id: 'MCH-004', name: 'Quality Control Station', type: 'Testing Equipment' },
        { id: 'MCH-005', name: 'Assembly Line Alpha', type: 'Robot Arm' }
      ];
    }
  }

  async healthCheck(): Promise<{ status: string; model_trained: boolean; timestamp: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      if (!response.ok) {
        throw new Error('Health check failed');
      }
      return await response.json();
    } catch (error) {
      console.error('Health check failed:', error);
      return {
        status: 'unhealthy',
        model_trained: false,
        timestamp: new Date().toISOString()
      };
    }
  }

  private getFallbackPrediction(machineData: MachineData): PredictionResponse {
    // Simple heuristic fallback (similar to original client-side logic)
    const { temperature, vibration, load, runtime } = machineData;
    
    let score = 100;
    if (temperature > 85) score -= (temperature - 85) * 2;
    if (temperature > 95) score -= (temperature - 95) * 3;
    if (vibration > 4) score -= (vibration - 4) * 8;
    if (vibration > 6) score -= (vibration - 6) * 12;
    if (load > 80) score -= (load - 80) * 1.5;
    if (load > 90) score -= (load - 90) * 3;
    if (runtime > 800) score -= (runtime - 800) * 0.02;

    score = Math.max(0, Math.min(100, Math.round(score)));

    let status: "normal" | "warning" | "failure";
    let message: string;
    let failureProbability: number;

    if (score >= 70) {
      status = "normal";
      message = "All systems operating within normal parameters.";
      failureProbability = Math.max(0, 100 - score);
    } else if (score >= 40) {
      status = "warning";
      message = "Anomalous readings detected. Preventive maintenance recommended.";
      failureProbability = Math.min(60, 100 - score);
    } else {
      status = "failure";
      message = "Critical failure risk! Immediate inspection required.";
      failureProbability = Math.min(95, 100 - score + 20);
    }

    const suggestions: string[] = [];
    if (temperature > 80) suggestions.push("Check motor temperature – cooling system may need inspection");
    if (vibration > 4) suggestions.push("Inspect vibration imbalance – bearings may be worn");
    if (load > 85) suggestions.push("Reduce load – operating near maximum capacity");
    if (runtime > 600) suggestions.push("Schedule preventive maintenance – extended runtime detected");
    if (status === "failure" && temperature > 90 && vibration > 5) {
      suggestions.push("Emergency shutdown recommended – compound stress detected");
    }
    if (suggestions.length === 0) suggestions.push("No immediate maintenance required – system healthy");

    return {
      machine_id: machineData.machine_id,
      timestamp: new Date().toISOString(),
      input_parameters: {
        temperature,
        vibration,
        load,
        runtime
      },
      prediction: {
        status,
        health_score: score,
        failure_probability: failureProbability,
        message,
        probabilities: {
          normal: status === "normal" ? 80 : status === "warning" ? 20 : 5,
          warning: status === "warning" ? 60 : status === "normal" ? 15 : 25,
          failure: status === "failure" ? 70 : status === "warning" ? 20 : 5
        }
      },
      maintenance_suggestions: suggestions,
      alert_sent: status === "failure"
    };
  }
}

export const apiService = new ApiService();
