# Google Sheets Integration Setup Guide

This guide will help you set up Google Sheets integration for the newsletter subscription and contact form.

## 📋 Overview

The website has two forms that need to store data in Google Sheets:
1. **Newsletter Form** (Home page) - Collects email addresses
2. **Contact Form** (Contact page) - Collects name, email, phone, subject, and message

---

## 🚀 Setup Instructions

### Step 1: Create Google Sheets

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet named "**Editkaro-Newsletter**"
3. In the first row, add headers:
   - Column A: `Email`
   - Column B: `Timestamp`

4. Create another spreadsheet named "**Editkaro-Contact-Form**"
5. In the first row, add headers:
   - Column A: `Name`
   - Column B: `Email`
   - Column C: `Phone`
   - Column D: `Subject`
   - Column E: `Message`
   - Column F: `Timestamp`

---

### Step 2: Create Google Apps Script for Newsletter

1. Open the "**Editkaro-Newsletter**" spreadsheet
2. Click on **Extensions** → **Apps Script**
3. Delete any existing code
4. Paste this code:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.email,
      data.timestamp
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({
      'result': 'success',
      'message': 'Email added successfully'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      'result': 'error',
      'message': error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

5. Click **Save Project** (💾 icon)
6. Name it "Newsletter Form Handler"
7. Click **Deploy** → **New deployment**
8. Click the gear icon (⚙️) → Select "**Web app**"
9. Fill in the details:
   - **Description**: Newsletter Form
   - **Execute as**: Me
   - **Who has access**: Anyone
10. Click **Deploy**
11. **Copy the Web App URL** - This is your `NEWSLETTER_SCRIPT_URL`
12. Click **Done**

---

### Step 3: Create Google Apps Script for Contact Form

1. Open the "**Editkaro-Contact-Form**" spreadsheet
2. Click on **Extensions** → **Apps Script**
3. Delete any existing code
4. Paste this code:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.name,
      data.email,
      data.phone,
      data.subject,
      data.message,
      data.timestamp
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({
      'result': 'success',
      'message': 'Contact form submitted successfully'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      'result': 'error',
      'message': error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

5. Click **Save Project** (💾 icon)
6. Name it "Contact Form Handler"
7. Click **Deploy** → **New deployment**
8. Click the gear icon (⚙️) → Select "**Web app**"
9. Fill in the details:
   - **Description**: Contact Form
   - **Execute as**: Me
   - **Who has access**: Anyone
10. Click **Deploy**
11. **Copy the Web App URL** - This is your `CONTACT_SCRIPT_URL`
12. Click **Done**

---

### Step 4: Update Your Website Code

1. Open `js/main.js` in your website files
2. Find these lines at the top:

```javascript
const NEWSLETTER_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_FOR_NEWSLETTER';
const CONTACT_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_FOR_CONTACT';
```

3. Replace them with your actual URLs:

```javascript
const NEWSLETTER_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID_HERE/exec';
const CONTACT_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID_HERE/exec';
```

4. Save the file

---

## ✅ Testing the Integration

### Test Newsletter Form:
1. Open `index.html` in your browser
2. Scroll to the newsletter section
3. Enter an email address
4. Click "Subscribe"
5. Check your "Editkaro-Newsletter" Google Sheet
6. You should see the email and timestamp

### Test Contact Form:
1. Open `contact.html` in your browser
2. Fill in all the fields
3. Click "Send Message"
4. Check your "Editkaro-Contact-Form" Google Sheet
5. You should see all the form data

---

## 🔧 Troubleshooting

### Forms not submitting?

1. **Check Console**: Open browser DevTools (F12) → Console tab
2. **Verify URLs**: Make sure you copied the complete Web App URLs
3. **Check Permissions**: Ensure "Who has access" is set to "Anyone"
4. **Redeploy**: Try creating a new deployment with a different version

### Data not appearing in sheets?

1. **Check Column Headers**: Make sure headers match exactly
2. **Test the Script**: In Apps Script, click "Run" to test
3. **Check Execution Log**: In Apps Script, View → Execution log
4. **Verify Sheet Name**: Make sure you're looking at the correct sheet

### "Authorization Required" error?

1. In Apps Script, click **Deploy** → **Manage deployments**
2. Click the pencil icon (✏️) to edit
3. Change version to "New version"
4. Click **Deploy**
5. Grant the necessary permissions when prompted

---

## 📊 Viewing Your Data

### Newsletter Emails:
- Open: https://sheets.google.com
- Find: "Editkaro-Newsletter"
- View all email subscriptions with timestamps

### Contact Form Submissions:
- Open: https://sheets.google.com
- Find: "Editkaro-Contact-Form"
- View all contact inquiries with complete details

---

## 🔒 Security & Privacy

- The scripts only write data to your sheets
- No sensitive information is exposed
- You control access to the Google Sheets
- Consider adding data validation in Google Sheets
- Regularly backup your sheets

---

## 📧 Email Notifications (Optional Enhancement)

To receive email notifications when forms are submitted, add this to your Apps Script:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    // Add data to sheet
    sheet.appendRow([
      data.email || data.name,
      data.timestamp
    ]);
    
    // Send email notification
    MailApp.sendEmail({
      to: "your-email@example.com",
      subject: "New Form Submission - Editkaro.in",
      body: "New submission received:\n\n" + JSON.stringify(data, null, 2)
    });
    
    return ContentService.createTextOutput(JSON.stringify({
      'result': 'success'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      'result': 'error',
      'message': error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

Replace `"your-email@example.com"` with your actual email address.

---

## 🎯 Advanced Features

### Auto-Response Email
Add this to send confirmation emails to users:

```javascript
MailApp.sendEmail({
  to: data.email,
  subject: "Thank you for contacting Editkaro.in",
  body: "Hi " + data.name + ",\n\nThank you for reaching out! We'll get back to you within 24 hours.\n\nBest regards,\nEditkaro.in Team"
});
```

### Data Validation
In your Google Sheet:
1. Select the email column
2. Data → Data validation
3. Criteria: Text contains "@"
4. This ensures valid email format

### Duplicate Prevention
Prevent duplicate email subscriptions:

```javascript
var emails = sheet.getRange(2, 1, sheet.getLastRow() - 1).getValues();
var emailList = emails.map(row => row[0]);

if (emailList.includes(data.email)) {
  return ContentService.createTextOutput(JSON.stringify({
    'result': 'error',
    'message': 'Email already subscribed'
  })).setMimeType(ContentService.MimeType.JSON);
}
```

---

## 📝 Export Data

### Export as Excel:
1. Open your Google Sheet
2. File → Download → Microsoft Excel (.xlsx)

### Export as CSV:
1. Open your Google Sheet
2. File → Download → Comma Separated Values (.csv)

---

## ✨ That's It!

Your forms are now connected to Google Sheets and will automatically store all submissions!

For questions or issues, check the [Troubleshooting](#troubleshooting) section above.

---

**Created for Editkaro.in - VaultofCodes Major Project**
