# ML/AI Setup Guide for Predict4o

## 🤖 Overview

This guide will help you set up and use the new Machine Learning and AI features in your predictive maintenance system. The system now includes real ML models that can predict machine failures with confidence scores and learn from data patterns.

## 📋 Prerequisites

- Python 3.8+
- Node.js 16+
- Backend server running on port 5000
- Frontend development server running

## 🚀 Quick Setup

### 1. Install ML Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Train ML Models

```bash
python train_models.py
```

This will:
- Generate 10,000 simulated historical data samples
- Train RandomForest and GradientBoosting models
- Save models as `.pkl` files
- Display training accuracy and feature importance

### 3. Start Backend Server

```bash
python app.py
```

### 4. Start Frontend

```bash
cd ..
npm run dev
```

## 🎯 New Features

### 1. ML-Powered Predictions

The system now uses real machine learning models instead of simple rules:

- **RandomForest Classifier**: Predicts failure probability
- **GradientBoosting Regressor**: Predicts time to failure
- **Confidence Scores**: Shows model certainty in predictions
- **Feature Importance**: Displays which parameters matter most

### 2. New API Endpoints

- `POST /predict` - Main prediction with ML option
- `GET /ml/status` - Check ML model availability
- `POST /ml/train` - Train new models
- `POST /ml/compare` - Compare ML vs rule-based
- `GET /ml/features` - Get feature information

### 3. Enhanced Frontend

- **AI Prediction Panel**: Control ML features
- **Enhanced Status Display**: Shows confidence and insights
- **Model Comparison**: Compare different prediction methods
- **Feature Importance Visualization**: See what drives predictions

## 🔧 Usage

### Making Predictions

```javascript
// Use ML predictions (default)
const response = await apiService.post('/predict', {
  machine_id: 'MCH-001',
  temperature: 85,
  vibration: 4.5,
  load: 75,
  runtime: 1200,
  use_ml: true  // Use ML model
});

// Use rule-based predictions
const response = await apiService.post('/predict', {
  machine_id: 'MCH-001',
  temperature: 85,
  vibration: 4.5,
  load: 75,
  runtime: 1200,
  use_ml: false  // Use rule-based logic
});
```

### Training Models

```bash
# Train with default 10,000 samples
python train_models.py

# Or via API
curl -X POST http://localhost:5000/ml/train \
  -H "Content-Type: application/json" \
  -d '{"num_samples": 5000}'
```

### Checking Model Status

```bash
curl http://localhost:5000/ml/status
```

## 📊 Model Details

### Features Used

1. **Temperature** (°C) - Operating temperature
2. **Vibration** (mm/s) - Vibration amplitude  
3. **Load** (%) - Operational load percentage
4. **Runtime** (hours) - Total machine runtime

### Models

- **Failure Classifier**: RandomForest with 100 estimators
- **Time-to-Failure**: GradientBoosting with 100 estimators
- **Feature Scaling**: StandardScaler for normalization

### Training Data

- 10,000 simulated historical records
- Multiple machine types (pump, motor, compressor, conveyor)
- Realistic failure patterns and degradation
- Balanced classes for better training

## 🎛️ Frontend Features

### AI Prediction Panel

- Toggle between ML and rule-based predictions
- Train models on demand
- View feature importance
- Check model status

### Enhanced Status Display

- Health score with confidence levels
- AI-powered recommendations
- Risk assessment
- Time-to-failure estimates

### Model Comparison

- Side-by-side comparison of ML vs rule-based
- See prediction differences
- Understand model behavior

## 🔍 Monitoring & Maintenance

### Model Performance

The system tracks:
- Prediction accuracy
- Mean absolute error for time-to-failure
- Cross-validation scores
- Feature importance over time

### Retraining

Models should be retrained:
- Monthly with new data
- When accuracy drops below 80%
- After major system changes
- With real historical data when available

### Data Collection

To improve models:
- Collect real failure data
- Log maintenance activities
- Track prediction accuracy
- Store sensor readings over time

## 🚨 Troubleshooting

### Common Issues

1. **Models not loading**
   - Run `python train_models.py` first
   - Check `.pkl` files exist in backend directory

2. **Low accuracy**
   - Increase training samples
   - Collect real historical data
   - Adjust model hyperparameters

3. **API errors**
   - Ensure backend is running on port 5000
   - Check ML dependencies are installed
   - Verify model files exist

### Logs

Check backend logs for:
- Model loading status
- Prediction accuracy
- API errors
- Training progress

## 📈 Future Enhancements

### Planned Features

1. **Real-time Learning**: Models that update continuously
2. **Deep Learning**: Neural networks for complex patterns
3. **Time Series Analysis**: LSTM models for temporal patterns
4. **Multi-sensor Fusion**: Combine data from multiple sensors
5. **Explainable AI**: SHAP values for model interpretation

### Data Improvements

1. **Real Historical Data**: Replace simulated data
2. **More Features**: Add pressure, flow rate, power consumption
3. **Machine Types**: Specific models for different equipment
4. **Environmental Factors**: Temperature, humidity, usage patterns

## 🎯 Success Metrics

### Model Performance Targets

- **Accuracy**: >85% for failure prediction
- **MAE**: <50 hours for time-to-failure
- **Confidence**: >80% for critical predictions
- **Response Time**: <100ms per prediction

### Business Impact

- **Reduced Downtime**: 30% fewer unexpected failures
- **Cost Savings**: 25% reduction in maintenance costs
- **Efficiency**: 40% better resource allocation
- **Safety**: 50% fewer critical incidents

## 📞 Support

For issues or questions:
1. Check this guide first
2. Review backend logs
3. Test with the comparison endpoint
4. Verify model training completed successfully

---

**Your system is now AI-powered! 🎉** The ML models will provide more accurate predictions with confidence scores, helping you make better maintenance decisions.
