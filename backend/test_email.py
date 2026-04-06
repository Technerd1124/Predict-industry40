#!/usr/bin/env python3
"""
Test script for email alert functionality
Run this to test email configuration without using the full system
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app import EMAIL_CONFIG, send_alert_email, predictor

def test_email_alerts():
    """Test email alerts with different scenarios"""
    
    print("🧪 PredictX Email Alert Test")
    print("=" * 50)
    
    # Test scenarios
    test_cases = [
        {
            'name': 'Critical Failure - Immediate',
            'machine_id': 'TEST-001',
            'temp': 95,
            'vibration': 8,
            'load': 95,
            'runtime': 900
        },
        {
            'name': 'Warning - 24 Hours',
            'machine_id': 'TEST-002', 
            'temp': 85,
            'vibration': 5,
            'load': 85,
            'runtime': 750
        },
        {
            'name': 'Normal - No Alert',
            'machine_id': 'TEST-003',
            'temp': 70,
            'vibration': 2,
            'load': 60,
            'runtime': 400
        }
    ]
    
    print(f"Email Configuration:")
    print(f"  From: {EMAIL_CONFIG['sender_email']}")
    print(f"  To: {EMAIL_CONFIG['dhanshrilondhe6@gmail.com']}")
    print(f"  SMTP: {EMAIL_CONFIG['smtp_server']}:{EMAIL_CONFIG['smtp_port']}")
    print()
    
    for i, test in enumerate(test_cases, 1):
        print(f"Test {i}: {test['name']}")
        print("-" * 30)
        
        # Make prediction
        prediction = predictor.predict(
            test['temp'], test['vibration'], test['load'], test['runtime']
        )
        
        print(f"  Status: {prediction['status'].upper()}")
        print(f"  Health Score: {prediction['health_score']}%")
        print(f"  Hours to Failure: {prediction.get('hours_to_failure', 'N/A')}")
        
        # Test email sending
        input_params = {
            'temperature': test['temp'],
            'vibration': test['vibration'], 
            'load': test['load'],
            'runtime': test['runtime']
        }
        
        if prediction['status'] in ['warning', 'failure']:
            print(f"  📧 Sending email alert...")
            success = send_alert_email(test['machine_id'], prediction, input_params)
            if success:
                print(f"  ✅ Email sent successfully!")
            else:
                print(f"  ❌ Email failed (check configuration)")
        else:
            print(f"  ℹ️  No email sent (normal status)")
        
        print()

if __name__ == "__main__":
    test_email_alerts()
