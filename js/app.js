// ============================================================
// LOYAPY TRADING — INVOICE APP LOGIC
// ============================================================

let itemCount = 0;
let invoiceItems = [];

// ── Initialise on DOM ready ──────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  populateStaticContent();
  setDefaultInvoiceNo();
  setDefaultDate();
  addItem(); // start with one blank row
  bindEvents();
  updateTotals();
});

// ── Populate labels and company info from constants ──────────
function populateStaticContent() {
  // Company header
  document.getElementById("co-name").textContent    = COMPANY.name;
  document.getElementById("co-address").textContent = COMPANY.address;
  document.getElementById("co-mobile").textContent  = COMPANY.mobile;
  document.getElementById("co-email").textContent   = COMPANY.email;

  // Signature block
  document.getElementById("partner-name").textContent  = COMPANY.managingPartnerName;
  document.getElementById("partner-label").textContent = LABELS.partnerSignature;
  document.getElementById("buyer-label").textContent   = LABELS.buyerSignature;

  // Logo fallback text
  const logoFallback = document.getElementById("logo-fallback");
  if (logoFallback) logoFallback.textContent = COMPANY.logoText;

  // Currency symbols
  document.querySelectorAll(".currency").forEach(el => {
    el.textContent = INVOICE_DEFAULTS.currency;
  });

  // Invoice title
  const titleEl = document.getElementById("invoice-title");
  if (titleEl) titleEl.textContent = LABELS.invoiceTitle;

  // Populate unit dropdowns (done dynamically per row)
}

// ── Auto invoice number ──────────────────────────────────────
function setDefaultInvoiceNo() {
  const now   = new Date();
  const yy    = String(now.getFullYear()).slice(-2);
  const mm    = String(now.getMonth() + 1).padStart(2, "0");
  const rand  = String(Math.floor(Math.random() * 900) + 100);
  const field = document.getElementById("invoice-no");
  if (field) field.value = `${INVOICE_DEFAULTS.invoicePrefix}${yy}${mm}-${rand}`;
}

// ── Set today as default date ─────────────────────────────────
function setDefaultDate() {
  const field = document.getElementById("issued-date");
  if (!field) return;
  const today = new Date();
  const day   = String(today.getDate()).padStart(2, "0");
  const months = ["Jan","Feb","Mar","Apr","May","Jun",
                  "Jul","Aug","Sep","Oct","Nov","Dec"];
  field.value = `${day} ${months[today.getMonth()]} ${today.getFullYear()}`;

  // Also set the hidden native date input
  const native = document.getElementById("issued-date-native");
  if (native) {
    const y = today.getFullYear();
    const m = String(today.getMonth()+1).padStart(2,"0");
    const d = String(today.getDate()).padStart(2,"0");
    native.value = `${y}-${m}-${d}`;
  }
}

// ── Date picker sync ─────────────────────────────────────────
function syncDate(nativeInput) {
  const val = nativeInput.value; // YYYY-MM-DD
  if (!val) return;
  const [y, m, d] = val.split("-");
  const months = ["Jan","Feb","Mar","Apr","May","Jun",
                  "Jul","Aug","Sep","Oct","Nov","Dec"];
  const display = document.getElementById("issued-date");
  if (display) display.value = `${d} ${months[parseInt(m)-1]} ${y}`;
}

// ── Add item row ─────────────────────────────────────────────
function addItem() {
  itemCount++;
  const tbody = document.getElementById("items-body");
  const id    = `item-${itemCount}`;

  const unitOptions = UNITS.map(u =>
    `<option value="${u}" ${u === INVOICE_DEFAULTS.defaultUnit ? "selected" : ""}>${u}</option>`
  ).join("");

  const tr = document.createElement("tr");
  tr.id = id;
  tr.className = "item-row";
  tr.innerHTML = `
    <td class="sl-cell">${itemCount}</td>
    <td><input type="text" class="cell-input" placeholder="Product name" oninput="updateTotals()"></td>
    <td><input type="text" class="cell-input" placeholder="Description"></td>
    <td><input type="number" class="cell-input num-input" placeholder="0" min="0" oninput="updateTotals()"></td>
    <td>
      <select class="cell-input unit-select">
        ${unitOptions}
      </select>
    </td>
    <td><input type="number" class="cell-input num-input" placeholder="0.00" min="0" step="0.01" oninput="updateTotals()"></td>
    <td class="amount-cell">0.00</td>
    <td class="action-cell">
      <button class="remove-btn" onclick="removeItem('${id}')" title="Remove row">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    </td>
  `;
  tbody.appendChild(tr);
  updateTotals();
}

// ── Remove item row ──────────────────────────────────────────
function removeItem(id) {
  const row = document.getElementById(id);
  if (row) row.remove();
  renumberRows();
  updateTotals();
}

// ── Renumber SL column after removal ─────────────────────────
function renumberRows() {
  const rows = document.querySelectorAll(".item-row");
  rows.forEach((row, idx) => {
    const slCell = row.querySelector(".sl-cell");
    if (slCell) slCell.textContent = idx + 1;
  });
}

// ── Calculate totals ─────────────────────────────────────────
function updateTotals() {
  const rows = document.querySelectorAll(".item-row");
  let subtotal = 0;

  rows.forEach(row => {
    const inputs  = row.querySelectorAll(".num-input");
    const qty     = parseFloat(inputs[0]?.value) || 0;
    const rate    = parseFloat(inputs[1]?.value) || 0;
    const amount  = qty * rate;
    const amtCell = row.querySelector(".amount-cell");
    if (amtCell) amtCell.textContent = formatNum(amount);
    subtotal += amount;
  });

  const prevDue   = parseFloat(document.getElementById("prev-due")?.value) || 0;
  const invoiceDue = parseFloat(document.getElementById("invoice-due-input")?.value) || 0;
  const totalDue  = subtotal + prevDue;
  const netPayable = totalDue - invoiceDue;

  setText("subtotal-val",    formatNum(subtotal));
  setText("prev-due-val",    formatNum(prevDue));
  setText("total-due-val",   formatNum(totalDue));
  setText("invoice-due-val", formatNum(invoiceDue));
  setText("net-due-val",     formatNum(netPayable));
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function formatNum(n) {
  return n.toLocaleString("en-BD", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// ── Bind live events ─────────────────────────────────────────
function bindEvents() {
  // Prev due and invoice due inputs
  ["prev-due", "invoice-due-input"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", updateTotals);
  });
}

// ── Print ────────────────────────────────────────────────────
function printInvoice() {
  window.print();
}

// ── Download as PDF via browser print-to-PDF ─────────────────
function downloadPDF() {
  // Set filename hint (works in most modern browsers)
  const invoiceNo = document.getElementById("invoice-no")?.value || "invoice";
  document.title = `Invoice_${invoiceNo}`;
  window.print();
}

// ── New / Reset invoice ───────────────────────────────────────
function newInvoice() {
  if (!confirm("Clear all data and start a new invoice?")) return;
  ["client-name","company-name","client-phone","client-address"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  const prevDue = document.getElementById("prev-due");
  if (prevDue) prevDue.value = "";
  const invDue = document.getElementById("invoice-due-input");
  if (invDue) invDue.value = "";

  document.getElementById("items-body").innerHTML = "";
  itemCount = 0;
  setDefaultInvoiceNo();
  setDefaultDate();
  addItem();
  updateTotals();
}
