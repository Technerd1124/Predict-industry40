#!/usr/bin/env python3
"""
Demo script to show what happens when you select different machines
"""

import requests
import json
import time

def test_machine_selection_impact():
    """Test how machine selection affects predictions and alerts"""
    
    base_url = "http://localhost:5000"
    
    # Get available machines
    print("🏭 Available Machines:")
    print("=" * 50)
    
    try:
        response = requests.get(f"{base_url}/machines")
        machines = response.json()
        
        for i, machine in enumerate(machines, 1):
            print(f"{i}. {machine['id']}: {machine['name']} ({machine['type']})")
        
        print("\n" + "=" * 50)
        print("🧪 Testing Machine Selection Impact")
        print("=" * 50)
        
        # Test each machine with same parameters to see if machine_id affects anything
        test_params = {
            'temperature': 92,
            'vibration': 6.5,
            'load': 88,
            'runtime': 850
        }
        
        for machine in machines:
            print(f"\n📊 Testing Machine: {machine['id']} - {machine['name']}")
            print("-" * 40)
            
            # Make prediction request
            test_data = {
                'machine_id': machine['id'],
                **test_params
            }
            
            try:
                response = requests.post(
                    f"{base_url}/predict",
                    json=test_data,
                    headers={'Content-Type': 'application/json'}
                )
                
                if response.status_code == 200:
                    result = response.json()
                    
                    print(f"  🏷️  Machine ID: {result['machine_id']}")
                    print(f"  📈 Status: {result['prediction']['status'].upper()}")
                    print(f"  ❤️  Health Score: {result['prediction']['health_score']}%")
                    print(f"  ⏰ Hours to Failure: {result['prediction'].get('hours_to_failure', 'N/A')}")
                    print(f"  📧 Email Alert: {'Sent' if result.get('alert_sent') else 'Not Required'}")
                    print(f"  📝 Message: {result['prediction']['message']}")
                    
                    # Show if this would trigger frontend notification
                    if result['prediction']['status'] in ['warning', 'failure']:
                        print(f"  🔔 Frontend: TOAST NOTIFICATION WILL APPEAR")
                    else:
                        print(f"  ℹ️  Frontend: No notification")
                        
                else:
                    print(f"  ❌ Error: {response.status_code}")
                    
            except Exception as e:
                print(f"  ❌ Connection error: {e}")
        
        print("\n" + "=" * 50)
        print("🎯 Key Findings:")
        print("=" * 50)
        print("1. Machine ID is included in email alerts")
        print("2. Machine ID appears in frontend notifications")
        print("3. Prediction algorithm is the same for all machines")
        print("4. Machine type helps identify equipment in alerts")
        print("5. Future: Could add machine-specific failure patterns")
        
        print("\n💡 How Machine Selection Affects the System:")
        print("• Email alerts include specific machine identification")
        print("• Frontend notifications show machine ID")
        print("• Dashboard displays selected machine info")
        print("• Maintenance suggestions can be machine-specific")
        print("• Data tracking per machine for historical analysis")
        
    except Exception as e:
        print(f"❌ Error getting machines: {e}")

if __name__ == "__main__":
    test_machine_selection_impact()
