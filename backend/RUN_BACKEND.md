# How to Run the Backend Server

## 🚀 Quick Start Commands

### Method 1: Using PowerShell (Recommended)
```powershell
# Navigate to backend directory
cd "c:\Users\Dhanshri\Documents\predictx-insight-dash\backend"

# Activate virtual environment
venv\Scripts\activate

# Start the server
python app.py
```

### Method 2: Using Command Prompt
```cmd
# Navigate to backend directory
cd c:\Users\Dhanshri\Documents\predictx-insight-dash\backend

# Activate virtual environment
venv\Scripts\activate.bat

# Start the server
python app.py
```

## 📋 Expected Output

When backend starts successfully, you should see:
```
🚀 Starting PredictX AI Backend API on http://localhost:5000
📡 Endpoints available:
  POST /predict - Machine failure prediction
  GET  /health  - Health check
  GET  /machines - List available machines
 * Serving Flask app 'app'
 * Debug mode: on
 * Running on all addresses (0.0.0.0)
 * Running on http://127.0.0.1:5000
 * Running on http://192.168.31.96:5000
WARNING:werkzeug: * Debugger is active!
INFO:werkzeug: * Debugger PIN: 420-691-664
```

## 🔧 Troubleshooting

### ❌ "venv\Scripts\activate not found"
**Solution**: The virtual environment might not exist
```powershell
# Create virtual environment
python -m venv venv

# Activate it
venv\Scripts\activate
```

### ❌ "python not recognized"
**Solution**: Use full path or check Python installation
```powershell
# Try with full path
C:\Python39\python.exe app.py

# Or check if Python is in PATH
python --version
```

### ❌ "Port 5000 already in use"
**Solution**: Kill existing processes
```powershell
# Find and kill Python processes
taskkill /F /IM python.exe

# Then restart server
python app.py
```

### ❌ "ModuleNotFoundError: No module named 'flask'"
**Solution**: Install dependencies
```powershell
# Activate virtual environment first
venv\Scripts\activate

# Install requirements
pip install -r requirements.txt
```

## 🌐 Server Status Check

Once running, test the backend:
```powershell
# Test health endpoint
curl http://localhost:5000/health

# Test machines endpoint  
curl http://localhost:5000/machines

# Test prediction endpoint
curl -X POST -H "Content-Type: application/json" -d '{"machine_id": "TEST", "temperature": 90, "vibration": 5, "load": 80, "runtime": 700}' http://localhost:5000/predict
```

## 🔄 Running Both Frontend & Backend

### Terminal 1 - Backend:
```powershell
cd "c:\Users\Dhanshri\Documents\predictx-insight-dash\backend"
venv\Scripts\activate
python app.py
```

### Terminal 2 - Frontend:
```powershell
cd "c:\Users\Dhanshri\Documents\predictx-insight-dash"
npm run dev
```

## 📱 Access Points

- **Backend API**: http://localhost:5000
- **Frontend App**: http://localhost:8080
- **Health Check**: http://localhost:5000/health
- **Machine List**: http://localhost:5000/machines

## ✅ Success Indicators

Backend is running when you see:
- ✅ `Starting PredictX AI Backend API` message
- ✅ `Running on http://127.0.0.1:5000` message  
- ✅ No error messages about ports or modules
- ✅ Requests to endpoints return responses

## 🛠️ Development Mode

The backend runs in debug mode by default, which means:
- 🔄 Auto-reloads on code changes
- 📊 Shows detailed error messages
- 🔍 Debugger is active for troubleshooting
- ⚠️ Not suitable for production use
