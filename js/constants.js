// ============================================================
// LOYAPY TRADING — INVOICE CONSTANTS / CONFIGURATION FILE
// Edit this file to update company info, labels, and defaults
// ============================================================

const COMPANY = {
  name: "Loyapy Trading",
  address: "Tintola Mor, Bhawal College Road- Gazipur, Bangladesh",
  mobile: "+8801963188339",
  email: "info.loyapy@gmail.com",         // optional
  website: "www.loyapy.com",        // optional
  logoText: "LP",                          // fallback if no logo image
  logoImage: "logo.png",            // path to logo (if exists)
  managingPartner: "Managing Partner",     // right signature label
  managingPartnerName: "Loyapy Trading",   // auto-filled signature name
};

const INVOICE_DEFAULTS = {
  currency: "৳",           // BDT taka sign
  currencyCode: "BDT",
  invoicePrefix: "LP-",
  defaultUnit: "Pcs",
  paymentTerms: "Due on receipt",
  notes: "Thank you for your business!", // footer note
};

const UNITS = [
  "Pcs",
  "Kg",
  "Gram",
  "Litre",
  "Meter",
  "Feet",
  "Box",
  "Dozen",
  "Set",
  "Bag",
  "Ton",
  "Other",
];

const LABELS = {
  invoiceTitle:       "INVOICE",
  invoiceNo:          "Invoice No.",
  issuedDate:         "Issued Date",
  clientName:         "Client Name",
  companyName:        "Company Name",
  phone:              "Phone",
  address:            "Address",
  prevDue:            "Previous Due",
  sl:                 "SL",
  productName:        "Product Name",
  description:        "Description",
  quantity:           "Qty",
  unit:               "Unit",
  rate:               "Rate",
  amount:             "Amount",
  subtotal:           "Sub Total",
  totalDue:           "Total Due",
  invoiceDue:         "Invoice Due",
  paymentNetDue:      "Net Payable",
  buyerSignature:     "Buyer's Signature",
  partnerSignature:   "Managing Partner",
  addItem:            "Add Item",
  print:              "Print Invoice",
  downloadPDF:        "Download as PDF",
  newInvoice:         "New Invoice",
};

const THEME = {
  primaryColor: "#1a3a5c",      // deep navy
  accentColor:  "#c9a84c",      // gold
  lightBg:      "#f8f6f1",      // warm off-white
  borderColor:  "#d4c9a8",
};

// Export for use across files
if (typeof module !== "undefined") {
  module.exports = { COMPANY, INVOICE_DEFAULTS, UNITS, LABELS, THEME };
}
