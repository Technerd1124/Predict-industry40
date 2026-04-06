# Email Alert Setup Guide

## Gmail Configuration for PredictX Alerts

### Step 1: Enable 2-Factor Authentication
1. Go to your Google Account: https://myaccount.google.com/
2. Click on "Security"
3. Enable "2-Step Verification" if not already enabled

### Step 2: Generate App Password
1. Go to Google Account Security: https://myaccount.google.com/security
2. Click on "2-Step Verification"
3. Scroll down and click on "App passwords"
4. Select:
   - App: "Other (Custom name)"
   - Name: "PredictX Monitoring System"
5. Click "Generate"
6. Copy the 16-character password (this is your App Password)

### Step 3: Update Email Configuration
Edit the `EMAIL_CONFIG` in `backend/app.py`:

```python
EMAIL_CONFIG = {
    'smtp_server': 'smtp.gmail.com',
    'smtp_port': 587,
    'sender_email': 'your-gmail@gmail.com',        # Your Gmail address
    'sender_password': 'your-16-digit-app-password',  # The App Password from Step 2
    'authority_email': 'maintenance@company.com'   # Recipient email
}
```

### Step 4: Test Email Alerts
1. Restart the Flask backend
2. Use the dashboard to create critical/warning conditions:
   - Set temperature > 90°C for critical alerts
   - Set temperature 80-90°C for warning alerts
3. Check the recipient's email for alerts

### Email Alert Features

#### Critical Alerts (Failure Status)
- 🚨 Immediate email notification
- Predicted failure time (within hours)
- Detailed machine parameters
- Emergency action steps
- Sent when health score < 40%

#### Warning Alerts (Warning Status)
- ⚠️ Proactive email notification
- Predicted failure time (24-48 hours)
- Maintenance recommendations
- Preventive action steps
- Sent when health score 40-69%

#### Time Predictions
The system estimates time to failure based on:
- Health score degradation rate
- Current parameter values
- Historical failure patterns

**Time Prediction Examples:**
- Health Score 20%: Failure within 2 hours
- Health Score 35%: Failure within 10 hours
- Health Score 45%: Failure within 20 hours

### Troubleshooting

#### "Authentication error" in logs
- Check Gmail App Password is correct
- Ensure 2-factor authentication is enabled
- Verify sender email is correct

#### No email received
- Check spam/junk folder
- Verify recipient email address
- Check backend logs for error messages

#### "SMTP server connection failed"
- Check internet connection
- Verify Gmail SMTP settings (smtp.gmail.com:587)
- Try restarting the backend server

### Security Notes
- Never use your regular Gmail password
- Use App Passwords for applications only
- Keep App Passwords confidential
- Change App Passwords if compromised

### Advanced Configuration
For production use, consider:
- Using a dedicated email service (SendGrid, Mailgun)
- Setting up email templates
- Adding SMS alerts
- Configuring email retry logic
- Setting up email analytics
