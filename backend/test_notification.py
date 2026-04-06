#!/usr/bin/env python3
"""
Test script to simulate email alerts for frontend notification testing
"""

import requests
import json
import time

def test_frontend_notifications():
    """Test different alert scenarios to show frontend notifications"""
    
    base_url = "http://localhost:5000"
    
    test_scenarios = [
        {
            'name': 'Critical Alert Test',
            'data': {
                'machine_id': 'TEST-CRITICAL',
                'temperature': 98,
                'vibration': 8,
                'load': 95,
                'runtime': 900
            }
        },
        {
            'name': 'Warning Alert Test',
            'data': {
                'machine_id': 'TEST-WARNING',
                'temperature': 88,
                'vibration': 5,
                'load': 85,
                'runtime': 750
            }
        },
        {
            'name': 'Normal Status Test',
            'data': {
                'machine_id': 'TEST-NORMAL',
                'temperature': 70,
                'vibration': 2,
                'load': 60,
                'runtime': 400
            }
        }
    ]
    
    print("🧪 Testing Frontend Notification System")
    print("=" * 50)
    
    for i, scenario in enumerate(test_scenarios, 1):
        print(f"\nTest {i}: {scenario['name']}")
        print("-" * 30)
        
        try:
            response = requests.post(
                f"{base_url}/predict",
                json=scenario['data'],
                headers={'Content-Type': 'application/json'}
            )
            
            if response.status_code == 200:
                result = response.json()
                print(f"✅ Status: {result['prediction']['status'].upper()}")
                print(f"📊 Health Score: {result['prediction']['health_score']}%")
                print(f"📧 Email Alert: {'Sent' if result.get('alert_sent') else 'Not Required'}")
                print(f"⏰ Hours to Failure: {result['prediction'].get('hours_to_failure', 'N/A')}")
                
                # Check if frontend should show notification
                if result['prediction']['status'] in ['warning', 'failure']:
                    print("🔔 Frontend notification should appear!")
                else:
                    print("ℹ️  No frontend notification (normal status)")
                    
            else:
                print(f"❌ Error: {response.status_code}")
                
        except Exception as e:
            print(f"❌ Connection error: {e}")
        
        if i < len(test_scenarios):
            print("⏳ Waiting 3 seconds before next test...")
            time.sleep(3)
    
    print("\n" + "=" * 50)
    print("🎯 Check your browser for toast notifications!")
    print("📧 Note: Email sending may fail due to Gmail authentication")
    print("🔔 Frontend notifications work regardless of email status")

if __name__ == "__main__":
    test_frontend_notifications()
