# Complete System Validation Checklist

## 🚀 Final Commands to Run PredictX System

### **Step 1: Start Backend Server**
```powershell
# Open PowerShell and run:
cd "c:\Users\Dhanshri\Documents\predictx-insight-dash\backend"
python -m venv venv
.\venv\Scripts\Activate
pip install -r requirements.txt
python app.py
```

**Expected Output:**
```
🚀 Starting PredictX AI Backend API on http://localhost:5000
📡 Endpoints available:
  POST /predict - Machine failure prediction
  GET  /health  - Health check
  GET  /machines - List available machines
Running on http://127.0.0.1:5000
```

### **Step 2: Start Frontend Server**
```powershell
# Open NEW PowerShell window and run:
cd "c:\Users\Dhanshri\Documents\predictx-insight-dash"
npm run dev
```

**Expected Output:**
```
VITE v5.4.21  ready in 1924 ms
➜  Local:   http://localhost:8080/
➜  Network: http://192.168.31.96:8080/
```

## ✅ Complete System Validation Tests

### **Test 1: Backend Health Check**
```powershell
curl http://localhost:5000/health
```
**Expected Response:**
```json
{
  "status": "healthy",
  "model_trained": true,
  "timestamp": "2026-04-06T..."
}
```

### **Test 2: Machine List**
```powershell
curl http://localhost:5000/machines
```
**Expected Response:**
```json
[
  {"id": "MCH-001", "name": "Primary Production Line A", "type": "CNC Machine"},
  {"id": "MCH-002", "name": "Secondary Production Line B", "type": "Lathe"},
  ...
]
```

### **Test 3: Critical Failure Prediction**
```powershell
curl -X POST -H "Content-Type: application/json" -d '{"machine_id": "TEST-CRITICAL", "temperature": 98, "vibration": 8, "load": 95, "runtime": 900}' http://localhost:5000/predict
```
**Expected Response:**
```json
{
  "machine_id": "TEST-CRITICAL",
  "prediction": {
    "status": "failure",
    "health_score": 0,
    "failure_probability": 95,
    "hours_to_failure": 0
  },
  "alert_sent": true
}
```

### **Test 4: Email Validation**
**Check Backend Logs for:**
```
📧 EMAIL ALERT SENT successfully to dhanshrilondhe916@gmail.com
📊 Machine: TEST-CRITICAL | Status: failure | Time to Failure: IMMEDIATE FAILURE EXPECTED
```

**Check Email Inbox:** `dhanshrilondhe916@gmail.com`

### **Test 5: Frontend Dashboard**
1. **Open Browser**: `http://localhost:8080/`
2. **Check Dashboard Elements:**
   - ✅ Machine selector dropdown
   - ✅ Summary cards with metrics
   - ✅ Status panel
   - ✅ Prediction panel
   - ✅ Machine charts
   - ✅ Maintenance panel

### **Test 6: Frontend Prediction**
1. **Set Critical Values** in Prediction Panel:
   - Temperature: `98`
   - Vibration: `8`
   - Load: `95`
   - Runtime: `900`
2. **Click "Predict"**
3. **Expected Results:**
   - 🚨 Red toast notification appears
   - Status panel shows "FAILURE"
   - Health score drops to 0%
   - Email sent notification in console

### **Test 7: Machine Selection**
1. **Change Machine** from dropdown
2. **Observe:**
   - Dashboard updates with new machine info
   - Auto-prediction runs
   - Context changes in alerts

### **Test 8: Generate Data Button**
1. **Click "Generate Data"** in navbar
2. **Expected:**
   - New data appears in charts
   - Status updates accordingly
   - Predictions recalculate

## 🔍 Browser Console Validation

**Open Developer Tools (F12) and check:**

### **Expected Console Logs:**
```
🔔 showEmailToast called: {status: "failure", machineId: "MCH-001", emailSent: true}
🚨 Showing critical toast for machine: MCH-001
📊 API Response: {prediction: {status: "failure", ...}, alert_sent: true}
🔔 Triggering toast notification for: failure
```

### **Expected Network Requests:**
- `POST /predict` → Status 200
- `GET /machines` → Status 200
- `GET /health` → Status 200

## 📧 Email System Validation

### **Critical Email Test:**
- **Subject**: `🚨 CRITICAL ALERT - Machine [ID] IMMEDIATE ACTION REQUIRED`
- **Content**: Machine details, parameters, time to failure
- **Recipient**: `dhanshrilondhe916@gmail.com`

### **Warning Email Test:**
- **Subject**: `⚠️ WARNING ALERT - Machine [ID] ATTENTION REQUIRED`
- **Content**: Warning details, maintenance recommendations
- **Recipient**: `dhanshrilondhe916@gmail.com`

## 🎯 Final Success Indicators

### **✅ Backend is Working When:**
- Server starts on `http://localhost:5000`
- All endpoints return 200 status
- Email logs show "EMAIL ALERT SENT successfully"
- No authentication errors

### **✅ Frontend is Working When:**
- Dashboard loads at `http://localhost:8080`
- All components render correctly
- Toast notifications appear for critical/warning
- Console shows expected debug logs

### **✅ Integration is Working When:**
- Frontend predictions trigger backend API calls
- Backend sends emails successfully
- Frontend shows toast notifications
- Email content matches prediction data

## 🚨 Troubleshooting Quick Fixes

### **Backend Issues:**
```powershell
# Port already in use
taskkill /F /IM python.exe

# Missing dependencies
pip install -r requirements.txt

# Virtual environment issues
python -m venv venv
.\venv\Scripts\Activate
```

### **Frontend Issues:**
```powershell
# Port conflict
npm run dev

# Clear cache
Ctrl+Shift+R (hard refresh)

# Restart frontend
npm run dev
```

### **Email Issues:**
- Check Gmail App Password: `zcvu ibuv fdtn celf`
- Verify recipient: `dhanshrilondhe916@gmail.com`
- Check spam folder

## 📋 Complete Validation Checklist

- [ ] Backend starts on port 5000
- [ ] Frontend starts on port 8080
- [ ] Health check returns healthy
- [ ] Machine list loads
- [ ] Critical prediction works
- [ ] Email sends successfully
- [ ] Frontend shows toast notifications
- [ ] Machine selection works
- [ ] Generate data button works
- [ ] Console logs show expected messages
- [ ] Network requests succeed
- [ ] Email content is correct

## 🎉 System Ready!

When all tests pass, your PredictX AI Monitoring System is fully operational with:
- ✅ Real-time machine failure prediction
- ✅ Email alert notifications
- ✅ Frontend dashboard with toasts
- ✅ Machine selection and monitoring
- ✅ Complete AI workflow integration
