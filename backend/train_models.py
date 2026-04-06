#!/usr/bin/env python3
"""
Model Training Script
Run this script to train ML models for the predictive maintenance system
"""

import sys
import os
from ml_model_trainer import PredictiveMaintenanceML

def main():
    print("🤖 Training ML Models for Predictive Maintenance System")
    print("=" * 60)
    
    # Initialize ML system
    ml_system = PredictiveMaintenanceML()
    
    # Train models
    print("\n📚 Training models on simulated historical data...")
    results = ml_system.train_models()
    
    # Display results
    print("\n✅ Training Complete!")
    print(f"📊 Failure Prediction Accuracy: {results['failure_accuracy']:.3f}")
    print(f"⏱️  Time to Failure MAE: {results['time_mae']:.2f} hours")
    print(f"🎯 Cross-validation Score: {results['cv_mean']:.3f} ± {results['cv_std']:.3f}")
    
    # Test predictions
    print("\n🧪 Testing predictions:")
    test_cases = [
        (75, 2.5, 60, 500, "Normal operation"),
        (88, 5.2, 82, 1200, "Warning conditions"),
        (95, 7.8, 92, 1800, "Critical failure risk")
    ]
    
    for temp, vib, load, runtime, description in test_cases:
        prediction = ml_system.predict_with_confidence(temp, vib, load, runtime)
        print(f"\n📋 {description}:")
        print(f"   Input: Temp={temp}°C, Vib={vib}mm/s, Load={load}%, Runtime={runtime}hrs")
        print(f"   Result: {prediction['status'].upper()} | Health: {prediction['health_score']}%")
        print(f"   Failure Risk: {prediction['failure_probability']}% | Time to Failure: {prediction['time_to_failure']}hrs")
        print(f"   Confidence: {prediction['confidence']}%")
    
    # Feature importance
    importance = ml_system.get_feature_importance()
    if importance:
        print("\n🎯 Feature Importance:")
        for feature, score in sorted(importance.items(), key=lambda x: x[1], reverse=True):
            print(f"   {feature}: {score:.3f}")
    
    print("\n🎉 Models saved and ready for use!")
    print("📁 Models saved as: failure_classifier.pkl, time_to_failure_regressor.pkl, feature_scaler.pkl")
    print("\n💡 The system will now use ML predictions automatically when available.")

if __name__ == "__main__":
    main()
