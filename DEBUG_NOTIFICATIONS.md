# Frontend Notification Debugging Guide

## 🔍 Why You're Not Seeing Toast Notifications

### Step 1: Check Browser Console
1. Open `http://localhost:8080/` in your browser
2. Press **F12** to open Developer Tools
3. Go to **Console** tab
4. Look for these log messages:

**Expected Logs:**
```
🔔 showEmailToast called: {status: "failure", machineId: "MCH-001", emailSent: true}
🚨 Showing critical toast for machine: MCH-001
📊 API Response: {prediction: {status: "failure", ...}, ...}
🔔 Triggering toast notification for: failure
```

### Step 2: Test Prediction Panel
1. Find the **Prediction Panel** on the right side of dashboard
2. Set these values:
   - Temperature: `98`
   - Vibration: `8`
   - Load: `95`
   - Runtime: `900`
3. Click **"Predict"** button
4. Watch console for debug messages

### Step 3: Check Toast Container
1. In Developer Tools, go to **Elements** tab
2. Search for `sonner` or `toast`
3. Look for elements like:
   ```html
   <div class="sonner-toast" data-sonner-toast>
   ```

### Step 4: Test Simple Toast
Open browser console and run:
```javascript
// Test if Sonner is working
import('sonner').then(sonner => {
    sonner.toast.success('Test notification');
});
```

### Common Issues & Solutions

#### ❌ No Console Logs
- **Problem**: API not being called
- **Solution**: Check if Prediction Panel button works

#### ❌ Console Shows Error
- **Problem**: JavaScript error blocking toast
- **Solution**: Check error message in console

#### ❌ No Toast Elements
- **Problem**: Sonner not rendering
- **Solution**: Check if `<Sonner />` is in App.tsx

#### ❌ Toast Appears But No Content
- **Problem**: CSS styling issue
- **Solution**: Check z-index and positioning

### Step 5: Network Check
1. In Developer Tools, go to **Network** tab
2. Click "Predict" button
3. Look for POST request to `/predict`
4. Check response contains:
   ```json
   {
     "prediction": {"status": "failure"},
     "alert_sent": true
   }
   ```

### If Still Not Working

1. **Restart Frontend**:
   ```bash
   # Kill current and restart
   npm run dev
   ```

2. **Clear Browser Cache**:
   - Ctrl+Shift+R (hard refresh)
   - Or clear cache in DevTools

3. **Check Sonner Version**:
   - Verify `package.json` has correct sonner version
   - Should be `^1.5.0` or similar

### Manual Test File
Open `frontend_test.html` in browser to test Sonner directly:
```
file:///c:/Users/Dhanshri/Documents/predictx-insight-dash/frontend_test.html
```

This will show if Sonner library itself is working.
