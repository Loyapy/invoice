# Loyapy Trading — Invoice System

## File Structure
```
loyapy-invoice/
├── index.html          ← Main invoice page
├── css/
│   └── invoice.css     ← All styles
├── js/
│   ├── constants.js    ← ⭐ Edit this to update company info, labels, units
│   └── app.js          ← Application logic
├── images/
│   └── logo.png        ← Replace with your actual company logo
└── README.md
```

## To Customise
- **Company info**: Edit `js/constants.js` → `COMPANY` object
- **Currency**: Edit `js/constants.js` → `INVOICE_DEFAULTS.currency`
- **Units list**: Edit `js/constants.js` → `UNITS` array
- **Logo**: Replace `images/logo.png` with your logo (64×64 or larger, circular looks best)
- **Colors**: Edit `js/constants.js` → `THEME` (also update CSS variables in `css/invoice.css`)

## How to Print / Save as PDF
1. Fill in the invoice details
2. Click **Print** or **Download PDF**
3. In the browser print dialog, choose "Save as PDF" as the destination
4. Recommended: A4, Portrait, Margins: Minimum
