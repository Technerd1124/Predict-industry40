# Frontend Email Alert Notifications - Demo Guide

## 🎯 How to Test Email Notifications in the Frontend

### Method 1: Using the Prediction Panel (Recommended)
1. Open your browser to `http://localhost:8080/`
2. Go to the main dashboard
3. Find the **Prediction Panel** on the right side
4. **For Critical Alert:**
   - Set Temperature: `95-100°C`
   - Set Vibration: `7-10 mm/s`
   - Set Load: `90-100%`
   - Set Runtime: `900+ hours`
   - Click **"Predict"**
   - **Result:** 🚨 Red toast notification appears

5. **For Warning Alert:**
   - Set Temperature: `85-90°C`
   - Set Vibration: `5-6 mm/s`
   - Set Load: `80-90%`
   - Set Runtime: `750-900 hours`
   - Click **"Predict"**
   - **Result:** ⚠️ Yellow toast notification appears

### Method 2: Using Generate Data Button
1. Click **"Generate Data"** in the navbar
2. The system will create random data
3. If critical/warning conditions are generated, notifications will appear automatically

### Method 3: Machine Selection
1. Select different machines from the dropdown
2. Each machine may have different baseline conditions
3. Some machines may trigger alerts based on their current state

## 📧 Notification Types

### 🚨 Critical Alert (Red Toast)
- **Triggers:** Health Score < 40%
- **Duration:** 8 seconds
- **Message:** "CRITICAL: Machine [ID] Failure Risk"
- **Description:** Shows if email was sent or service unavailable
- **Action:** "View Details" button

### ⚠️ Warning Alert (Yellow Toast)
- **Triggers:** Health Score 40-69%
- **Duration:** 6 seconds
- **Message:** "WARNING: Machine [ID] Needs Attention"
- **Description:** Shows maintenance recommendations

## 🔧 Email Configuration Status

The system currently shows notifications regardless of email sending status:
- ✅ **Email Sent:** "Email alert sent - Immediate action required"
- ❌ **Email Failed:** "Immediate action required - Email service unavailable"

## 🎨 Visual Features

- **Toast Position:** Top-right corner
- **Animation:** Slide in from right
- **Auto-dismiss:** After specified duration
- **Manual dismiss:** Click X button
- **Interactive:** Can click "View Details" action

## 📱 Mobile Responsive

- Toast notifications adapt to mobile screens
- Touch-friendly dismiss button
- Readable text sizing

## 🧪 Quick Test Values

| Status | Temperature | Vibration | Load | Runtime |
|--------|-------------|------------|------|---------|
| Normal | 70°C | 2 mm/s | 60% | 400h |
| Warning | 87°C | 5.5 mm/s | 85% | 800h |
| Critical | 96°C | 8 mm/s | 95% | 920h |

## 🔍 Debugging

If notifications don't appear:
1. Check browser console for errors
2. Ensure backend is running on `localhost:5000`
3. Verify API response contains prediction status
4. Check that `toast` import from 'sonner' is working

## 📝 Notes

- Notifications work even if email authentication fails
- System uses existing Sonner toast library
- No additional dependencies required
- Toasts are accessible and keyboard navigable
