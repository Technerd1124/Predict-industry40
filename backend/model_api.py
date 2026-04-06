"""
Additional ML-specific API endpoints
"""

from flask import Flask, request, jsonify
from ml_model_trainer import PredictiveMaintenanceML
import logging

logger = logging.getLogger(__name__)

def register_ml_endpoints(app):
    """Register ML-specific endpoints"""
    
    @app.route('/ml/train', methods=['POST'])
    def train_ml_models():
        """Train ML models on demand"""
        try:
            data = request.get_json() or {}
            num_samples = data.get('num_samples', 10000)
            
            ml_system = PredictiveMaintenanceML()
            results = ml_system.train_models()
            
            return jsonify({
                'status': 'success',
                'message': 'ML models trained successfully',
                'results': results,
                'feature_importance': ml_system.get_feature_importance()
            })
            
        except Exception as e:
            logger.error(f"ML training error: {str(e)}")
            return jsonify({
                'status': 'error',
                'message': f'ML training failed: {str(e)}'
            }), 500
    
    @app.route('/ml/status', methods=['GET'])
    def ml_status():
        """Check ML model status"""
        try:
            ml_system = PredictiveMaintenanceML()
            
            if ml_system.is_trained:
                return jsonify({
                    'status': 'trained',
                    'message': 'ML models are loaded and ready',
                    'feature_importance': ml_system.get_feature_importance(),
                    'features': ml_system.feature_columns
                })
            else:
                return jsonify({
                    'status': 'not_trained',
                    'message': 'ML models not found. Run training first.',
                    'action_required': 'POST /ml/train to train models'
                })
                
        except Exception as e:
            logger.error(f"ML status check error: {str(e)}")
            return jsonify({
                'status': 'error',
                'message': f'Status check failed: {str(e)}'
            }), 500
    
    @app.route('/ml/compare', methods=['POST'])
    def compare_predictions():
        """Compare ML vs rule-based predictions"""
        try:
            data = request.get_json()
            
            # Validate required fields
            required_fields = ['temperature', 'vibration', 'load', 'runtime']
            for field in required_fields:
                if field not in data:
                    return jsonify({
                        'status': 'error',
                        'message': f'Missing required field: {field}'
                    }), 400
            
            temperature = float(data['temperature'])
            vibration = float(data['vibration'])
            load = float(data['load'])
            runtime = float(data['runtime'])
            
            # Get both predictions
            from app import predictor, ml_predictor
            
            rule_based = predictor.predict(temperature, vibration, load, runtime)
            
            if ml_predictor.is_trained:
                ml_prediction = ml_predictor.predict_with_confidence(temperature, vibration, load, runtime)
            else:
                ml_prediction = {'error': 'ML models not trained'}
            
            return jsonify({
                'status': 'success',
                'input': {
                    'temperature': temperature,
                    'vibration': vibration,
                    'load': load,
                    'runtime': runtime
                },
                'rule_based': rule_based,
                'ml_prediction': ml_prediction,
                'comparison': {
                    'health_score_diff': ml_prediction.get('health_score', 0) - rule_based.get('health_score', 0),
                    'status_match': ml_prediction.get('status') == rule_based.get('status'),
                    'ml_confidence': ml_prediction.get('confidence', 0)
                }
            })
            
        except Exception as e:
            logger.error(f"Comparison error: {str(e)}")
            return jsonify({
                'status': 'error',
                'message': f'Comparison failed: {str(e)}'
            }), 500
    
    @app.route('/ml/features', methods=['GET'])
    def get_features():
        """Get feature information and importance"""
        try:
            ml_system = PredictiveMaintenanceML()
            
            response = {
                'features': ml_system.feature_columns,
                'model_type': 'Ensemble (RandomForest + GradientBoosting)',
                'training_data': 'Simulated historical maintenance data',
                'target_variables': [
                    'failure_within_24h (classification)',
                    'time_to_failure (regression)'
                ]
            }
            
            if ml_system.is_trained:
                response['feature_importance'] = ml_system.get_feature_importance()
                response['status'] = 'trained'
            else:
                response['status'] = 'not_trained'
            
            return jsonify(response)
            
        except Exception as e:
            logger.error(f"Feature info error: {str(e)}")
            return jsonify({
                'status': 'error',
                'message': f'Failed to get features: {str(e)}'
            }), 500
