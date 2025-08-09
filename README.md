# 7-Eleven Cheap Gas Finder (Australia)

This Google Apps Script helps you find the cheapest gas prices from 7-Eleven in Australia and sends an email alert when prices drop below your specified threshold.

## Features

- Monitors 7-Eleven fuel prices for your selected region(s)
- Sends email alerts when prices fall below your set price hurdle
- Easy configuration for region, fuel type, and price threshold

## Setup Instructions

1. **Copy the Script**
   - Copy the contents of [`code.gs`](code.gs) into a new [Google Apps Script](https://script.google.com/) project.

2. **Configure Your Settings**
   - At the top of the script, edit the `settings` variable:
     ```js
     var settings = {
       "regions": ["VIC"], // List of regions (e.g., VIC, NSW, QLD)
       "prices": [["Diesel", 175]], // Array of [FuelType, MaxPrice]
       "to": "YOUR_EMAIL_ADDRESS", // Your email address
       "subject": "🔔 11-Seven Price Alert" // Email subject
     };
     ```
   - Change `"YOUR_EMAIL_ADDRESS"` to your actual email address.
   - Adjust regions, fuel types, and price hurdles as needed.

3. **Set Up Triggers**
   - In the Apps Script editor, go to **Triggers** (clock icon).
   - Add a new trigger for the `myFunction` function.
   - Choose your preferred schedule (e.g., every hour).

4. **Authorize the Script**
   - The first time you run the script, you will be prompted to authorize access to your Google account and email.

## How It Works

- The script fetches the latest 7-Eleven fuel prices for your selected region(s).
- If any price is below your specified threshold, you'll receive an email alert with the details.
- The script remembers previously alerted prices and only notifies you about new price drops.

## Notes

- This script is intended for personal use.
- Make sure your email address is correct in the settings.
- You can monitor multiple regions and fuel types by editing the `settings` variable.

## Example Settings

```js
var settings = {
  "regions": ["VIC", "NSW"],
  "prices": [["Diesel", 175], ["U91", 160]],
  "to": "your@email.com",
  "subject": "🔔 11-Seven Price Alert"
};
```

---

**Disclaimer:** This project is not affiliated with 7-Eleven. Use at your own