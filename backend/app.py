from flask import Flask, request, jsonify
from flask_cors import CORS
import datetime
import logging
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from ml_model_trainer import PredictiveMaintenanceML
from model_api import register_ml_endpoints

app = Flask(__name__)
CORS(app)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Email configuration - UPDATE THESE WITH YOUR ACTUAL GMAIL DETAILS
EMAIL_CONFIG = {
    'smtp_server': 'smtp.gmail.com',
    'smtp_port': 587,
    'sender_email': 'dhanshrilondhe6@gmail.com',  # Your Gmail
    'sender_password': 'zcvu ibuv fdtn celf',   # Your Gmail App Password
    'authority_email': 'dhanshrilondhe916@gmail.com'  # Recipient email
}

class SimplePredictor:
    """Simple rule-based predictor for demonstration"""
    
    def predict(self, temperature, vibration, load, runtime):
        """Make prediction using rule-based logic"""
        try:
            # Calculate health score (0-100)
            score = 100
            if temperature > 85: score -= (temperature - 85) * 2
            if temperature > 95: score -= (temperature - 95) * 3
            if vibration > 4: score -= (vibration - 4) * 8
            if vibration > 6: score -= (vibration - 6) * 12
            if load > 80: score -= (load - 80) * 1.5
            if load > 90: score -= (load - 90) * 3
            if runtime > 800: score -= (runtime - 800) * 0.02

            score = max(0, min(100, int(score)))

            # Determine status and time to failure
            if score >= 70:
                status = 'normal'
                message = 'All systems operating within normal parameters.'
                failure_prob = max(0, 100 - score)
                hours_to_failure = None
            elif score >= 40:
                status = 'warning'
                message = 'Anomalous readings detected. Preventive maintenance recommended.'
                failure_prob = min(60, 100 - score)
                # Estimate hours to failure based on health score degradation
                hours_to_failure = max(1, int((score - 40) * 2)) if score < 50 else None
            else:
                status = 'failure'
                message = 'Critical failure risk! Immediate inspection required.'
                failure_prob = min(95, 100 - score + 20)
                # Critical - failure expected very soon
                hours_to_failure = max(0, int(score / 10))

            return {
                'status': status,
                'health_score': score,
                'failure_probability': int(failure_prob),
                'message': message,
                'hours_to_failure': hours_to_failure,
                'probabilities': {
                    'normal': 80 if status == 'normal' else (20 if status == 'warning' else 5),
                    'warning': 60 if status == 'warning' else (15 if status == 'normal' else 25),
                    'failure': 70 if status == 'failure' else (20 if status == 'warning' else 5)
                }
            }
            
        except Exception as e:
            logger.error(f"Prediction error: {str(e)}")
            return {
                'status': 'error',
                'message': f'Prediction failed: {str(e)}'
            }

# Initialize predictors
predictor = SimplePredictor()
ml_predictor = PredictiveMaintenanceML()

# Try to load pre-trained ML models
try:
    ml_predictor.load_models()
    logger.info("ML models loaded successfully")
except:
    logger.warning("ML models not found. Using rule-based predictions. Run ml_model_trainer.py to train models.")

def send_alert_email(machine_id, prediction_data, input_parameters):
    """Send email alert for critical failures with time prediction"""
    try:
        if prediction_data['status'] not in ['warning', 'failure']:
            return False
        
        # Create email content
        msg = MIMEMultipart()
        msg['From'] = EMAIL_CONFIG['sender_email']
        msg['To'] = EMAIL_CONFIG['authority_email']
        
        # Determine urgency level
        if prediction_data['status'] == 'failure':
            urgency = "🚨 CRITICAL"
            subject_prefix = "IMMEDIATE ACTION REQUIRED"
            time_frame = "WITHIN HOURS"
        else:
            urgency = "⚠️ WARNING"
            subject_prefix = "ATTENTION REQUIRED"
            time_frame = "WITHIN 24-48 HOURS"
        
        hours_to_failure = prediction_data.get('hours_to_failure')
        if hours_to_failure is not None:
            if hours_to_failure == 0:
                time_prediction = "IMMEDIATE FAILURE EXPECTED"
            elif hours_to_failure <= 2:
                time_prediction = f"WITHIN {hours_to_failure} HOUR(S)"
            elif hours_to_failure <= 24:
                time_prediction = f"WITHIN {hours_to_failure} HOURS"
            else:
                time_prediction = f"WITHIN {hours_to_failure} HOURS"
        else:
            time_prediction = time_frame
        
        msg['Subject'] = f'{urgency} ALERT - Machine {machine_id} {subject_prefix}'
        
        # Create detailed email body
        body = f"""
{'='*60}
{urgency} MACHINE FAILURE ALERT
{'='*60}

MACHINE DETAILS:
• Machine ID: {machine_id}
• Alert Time: {datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')}
• Predicted Failure: {time_prediction}

CURRENT READINGS:
• Temperature: {input_parameters['temperature']}°C
• Vibration: {input_parameters['vibration']} mm/s
• Load: {input_parameters['load']}%
• Runtime: {input_parameters['runtime']} hours

PREDICTION ANALYSIS:
• Status: {prediction_data['status'].upper()}
• Health Score: {prediction_data['health_score']}%
• Failure Probability: {prediction_data['failure_probability']}%

RECOMMENDATION: {prediction_data['message']}

{'='*60}
REQUIRED ACTIONS:
{'='*60}

"""
        
        if prediction_data['status'] == 'failure':
            body += """
🔴 CRITICAL ACTIONS:
1. SHUTDOWN the machine immediately to prevent catastrophic damage
2. Contact maintenance team NOW
3. Clear the area around the machine
4. Prepare for emergency repair procedures
5. Document all recent operational parameters

⏰ TIME SENSITIVE: Failure expected within hours!
"""
        else:
            body += f"""
🟡 WARNING ACTIONS:
1. Schedule maintenance within {hours_to_failure or '24'} hours
2. Reduce operational load by 25%
3. Increase monitoring frequency to every 30 minutes
4. Prepare spare parts for potential replacement
5. Review recent maintenance logs

⏰ TIME SENSITIVE: Failure predicted within {hours_to_failure or '24-48'} hours!
"""
        
        body += f"""

{'='*60}
SYSTEM INFORMATION:
{'='*60}
• PredictX AI Monitoring System
• Automated Alert Generated
• Model Version: 1.0
• Confidence: {prediction_data['failure_probability']}%

This is an automated alert. Please do not reply to this email.
For system support, contact your IT administrator.

{'='*60}
"""
        
        msg.attach(MIMEText(body, 'plain'))
        
        # Send email
        try:
            server = smtplib.SMTP(EMAIL_CONFIG['smtp_server'], EMAIL_CONFIG['smtp_port'])
            server.starttls()
            server.login(EMAIL_CONFIG['sender_email'], EMAIL_CONFIG['sender_password'])
            text = msg.as_string()
            server.sendmail(EMAIL_CONFIG['sender_email'], EMAIL_CONFIG['authority_email'], text)
            server.quit()
            
            logger.info(f"📧 EMAIL ALERT SENT successfully to {EMAIL_CONFIG['authority_email']}")
            logger.info(f"📊 Machine: {machine_id} | Status: {prediction_data['status']} | Time to Failure: {time_prediction}")
            return True
            
        except smtplib.SMTPAuthenticationError:
            logger.error("❌ EMAIL FAILED: Authentication error. Check Gmail credentials and App Password.")
            return False
        except Exception as e:
            logger.error(f"❌ EMAIL FAILED: {str(e)}")
            return False
        
    except Exception as e:
        logger.error(f"❌ Error preparing email: {str(e)}")
        return False

def get_maintenance_suggestions(temperature, vibration, load, runtime, status):
    """Generate maintenance suggestions based on parameters and status"""
    suggestions = []
    
    if temperature > 80:
        suggestions.append("Check motor temperature – cooling system may need inspection")
    if vibration > 4:
        suggestions.append("Inspect vibration imbalance – bearings may be worn")
    if load > 85:
        suggestions.append("Reduce load – operating near maximum capacity")
    if runtime > 600:
        suggestions.append("Schedule preventive maintenance – extended runtime detected")
    
    if status == 'failure':
        suggestions.append("EMERGENCY: Immediate shutdown recommended – compound stress detected")
    elif status == 'warning':
        suggestions.append("Schedule maintenance within 24 hours – warning conditions detected")
    
    if not suggestions:
        suggestions.append("No immediate maintenance required – system healthy")
    
    return suggestions

@app.route('/predict', methods=['POST'])
def predict():
    """Main prediction endpoint"""
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['machine_id', 'temperature', 'vibration', 'load', 'runtime']
        for field in required_fields:
            if field not in data:
                return jsonify({
                    'status': 'error',
                    'message': f'Missing required field: {field}'
                }), 400
        
        # Extract parameters
        machine_id = data['machine_id']
        temperature = float(data['temperature'])
        vibration = float(data['vibration'])
        load = float(data['load'])
        runtime = float(data['runtime'])
        
        # Choose prediction method (ML if available, fallback to rule-based)
        use_ml = data.get('use_ml', True) and ml_predictor.is_trained
        
        logger.info(f"🔧 Processing prediction for Machine {machine_id}")
        logger.info(f"📊 Input: Temp={temperature}°C, Vib={vibration}mm/s, Load={load}%, Runtime={runtime}hrs")
        logger.info(f"🤖 Using {'ML Model' if use_ml else 'Rule-based'} prediction")
        
        # Make prediction
        if use_ml:
            prediction = ml_predictor.predict_with_confidence(temperature, vibration, load, runtime)
        else:
            prediction = predictor.predict(temperature, vibration, load, runtime)
        
        if prediction['status'] == 'error':
            return jsonify(prediction), 500
        
        # Get maintenance suggestions
        suggestions = get_maintenance_suggestions(temperature, vibration, load, runtime, prediction['status'])
        
        # Send email alert if critical or warning
        alert_sent = send_alert_email(machine_id, prediction, {
            'temperature': temperature,
            'vibration': vibration,
            'load': load,
            'runtime': runtime
        })
        
        # Prepare response
        response = {
            'machine_id': machine_id,
            'timestamp': datetime.datetime.now().isoformat(),
            'input_parameters': {
                'temperature': temperature,
                'vibration': vibration,
                'load': load,
                'runtime': runtime
            },
            'prediction': prediction,
            'maintenance_suggestions': suggestions,
            'alert_sent': alert_sent
        }
        
        logger.info(f"✅ Prediction complete: {prediction['status'].upper()} | Health: {prediction['health_score']}% | Alert: {alert_sent}")
        
        return jsonify(response)
        
    except Exception as e:
        logger.error(f"❌ Prediction endpoint error: {str(e)}")
        return jsonify({
            'status': 'error',
            'message': f'Internal server error: {str(e)}'
        }), 500

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model_trained': True,
        'timestamp': datetime.datetime.now().isoformat()
    })

@app.route('/machines', methods=['GET'])
def get_machines():
    """Get list of available machines"""
    machines = [
        {'id': 'MCH-001', 'name': 'Primary Production Line A', 'type': 'CNC Machine'},
        {'id': 'MCH-002', 'name': 'Secondary Production Line B', 'type': 'Lathe'},
        {'id': 'MCH-003', 'name': 'Packaging Unit 1', 'type': 'Conveyor System'},
        {'id': 'MCH-004', 'name': 'Quality Control Station', 'type': 'Testing Equipment'},
        {'id': 'MCH-005', 'name': 'Assembly Line Alpha', 'type': 'Robot Arm'}
    ]
    return jsonify(machines)

if __name__ == '__main__':
    # Register ML-specific endpoints
    register_ml_endpoints(app)
    
    logger.info("🚀 Starting PredictX AI Backend API on http://localhost:5000")
    logger.info("📡 Endpoints available:")
    logger.info("  POST /predict - Machine failure prediction")
    logger.info("  GET  /health  - Health check")
    logger.info("  GET  /machines - List available machines")
    app.run(debug=True, host='0.0.0.0', port=5000)
