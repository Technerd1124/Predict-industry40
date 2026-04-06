import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Brain, TrendingUp, AlertTriangle, CheckCircle, BarChart3 } from "lucide-react";
import { apiService, type PredictionResponse } from "@/lib/api";

interface AIPredictionPanelProps {
  onPredictionUpdate?: (prediction: PredictionResponse) => void;
}

export default function AIPredictionPanel({ onPredictionUpdate }: AIPredictionPanelProps) {
  const [useML, setUseML] = useState(true);
  const [mlStatus, setMlStatus] = useState<'checking' | 'available' | 'unavailable'>('checking');
  const [comparison, setComparison] = useState<any>(null);
  const [isComparing, setIsComparing] = useState(false);
  const [featureImportance, setFeatureImportance] = useState<any>(null);

  useEffect(() => {
    checkMLStatus();
  }, []);

  const checkMLStatus = async () => {
    try {
      const response = await apiService.get('/ml/status');
      setMlStatus(response.data.status === 'trained' ? 'available' : 'unavailable');
      if (response.data.feature_importance) {
        setFeatureImportance(response.data.feature_importance);
      }
    } catch (error) {
      console.error('Failed to check ML status:', error);
      setMlStatus('unavailable');
    }
  };

  const comparePredictions = async (params: any) => {
    setIsComparing(true);
    try {
      const response = await apiService.post('/ml/compare', params);
      setComparison(response.data);
    } catch (error) {
      console.error('Failed to compare predictions:', error);
    } finally {
      setIsComparing(false);
    }
  };

  const trainModels = async () => {
    try {
      const response = await apiService.post('/ml/train', { num_samples: 5000 });
      if (response.data.status === 'success') {
        setMlStatus('available');
        setFeatureImportance(response.data.feature_importance);
        checkMLStatus();
      }
    } catch (error) {
      console.error('Failed to train models:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      case 'critical': 
      case 'failure': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'normal': return <CheckCircle className="h-4 w-4" />;
      case 'warning': return <AlertTriangle className="h-4 w-4" />;
      case 'critical': 
      case 'failure': return <AlertTriangle className="h-4 w-4" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* ML Status Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            AI/ML Model Status
          </CardTitle>
          <CardDescription>
            Machine learning model availability and configuration
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Badge variant={mlStatus === 'available' ? 'default' : 'secondary'}>
                {mlStatus === 'checking' ? 'Checking...' : 
                 mlStatus === 'available' ? 'ML Available' : 'ML Unavailable'}
              </Badge>
              {getStatusIcon(mlStatus === 'available' ? 'normal' : 'warning')}
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="use-ml"
                checked={useML}
                onCheckedChange={setUseML}
                disabled={mlStatus !== 'available'}
              />
              <Label htmlFor="use-ml">Use ML Predictions</Label>
            </div>
          </div>

          {mlStatus === 'unavailable' && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                ML models are not trained. Click below to train models with simulated historical data.
              </p>
              <Button onClick={trainModels} variant="outline" size="sm">
                <Brain className="h-4 w-4 mr-2" />
                Train ML Models
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Feature Importance */}
      {featureImportance && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Feature Importance
            </CardTitle>
            <CardDescription>
              How much each sensor parameter contributes to predictions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(featureImportance)
                .sort(([, a], [, b]) => (b as number) - (a as number))
                .map(([feature, importance]) => (
                  <div key={feature} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="capitalize">{feature.replace('_', ' ')}</span>
                      <span>{((importance as number) * 100).toFixed(1)}%</span>
                    </div>
                    <Progress value={(importance as number) * 100} className="h-2" />
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Prediction Comparison */}
      {comparison && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              ML vs Rule-Based Comparison
            </CardTitle>
            <CardDescription>
              Compare predictions from ML model and rule-based system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Rule-based */}
              <div className="space-y-2">
                <h4 className="font-medium">Rule-Based</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <Badge variant={comparison.rule_based.status === 'normal' ? 'default' : 'destructive'}>
                      {comparison.rule_based.status}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Health Score:</span>
                    <span>{comparison.rule_based.health_score}%</span>
                  </div>
                </div>
              </div>

              {/* ML Prediction */}
              <div className="space-y-2">
                <h4 className="font-medium">ML Model</h4>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <Badge variant={comparison.ml_prediction.status === 'normal' ? 'default' : 'destructive'}>
                      {comparison.ml_prediction.status}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Health Score:</span>
                    <span>{comparison.ml_prediction.health_score}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Confidence:</span>
                    <span>{comparison.ml_prediction.confidence}%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison Summary */}
            <div className="mt-4 pt-4 border-t">
              <div className="text-sm text-muted-foreground">
                <p>• Status Match: {comparison.comparison.status_match ? '✅' : '❌'}</p>
                <p>• Health Score Difference: {comparison.comparison.health_score_diff.toFixed(1)}%</p>
                <p>• ML Confidence: {comparison.comparison.ml_confidence}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Model Info */}
      <Card>
        <CardHeader>
          <CardTitle>Model Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm space-y-2 text-muted-foreground">
            <p><strong>Model Type:</strong> Ensemble (RandomForest + GradientBoosting)</p>
            <p><strong>Training Data:</strong> Simulated historical maintenance records</p>
            <p><strong>Features:</strong> Temperature, Vibration, Load, Runtime</p>
            <p><strong>Predictions:</strong> Failure probability, Time to failure, Health score</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
