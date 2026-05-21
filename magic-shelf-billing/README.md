# 🧾 Magic Shelf Billing App

A professional desktop billing software built for **Magic Shelf Stationery & Gifts**, Kodagu, Karnataka.
Generate GST invoices, save as PDF, and print directly — all offline, no internet required.

---

## ✨ Features

- 🧾 **GST Invoice Generation** — supports 0%, 5%, 12%, 18%, 28%
- 💰 **Flat Discount** — apply ₹ discount per bill
- 🔢 **Auto Invoice Numbering** — resets daily, increments per bill (e.g. `MS-001-20MAY26`)
- 📅 **Auto Date** — always locked to today, no past or future dates
- 💾 **Save as PDF** — silently saves to `Desktop/Invoices/` folder
- 🖨 **Direct Print** — select printer once, prints directly every time after
- 📁 **All Bills Stored** — every bill saved automatically with customer name + date
- 🖥️ **Desktop App** — runs like normal software, no browser needed
- 📴 **100% Offline** — no internet required after setup

---

## 🖥️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | Frontend UI |
| Vite 8 | Build tool |
| Electron 42 | Desktop app wrapper |
| electron-builder | Build `.exe` installer |
| jsPDF | PDF generation |
| html2canvas | Invoice capture |

---

## 📁 Project Structure

```
magic-shelf-billing/
├── electron/
│   ├── main.js          # Electron main process — window, PDF save, print
│   └── preload.js       # Bridge between Electron and React
├── src/
│   ├── components/
│   │   ├── BillForm.jsx        # Left panel — bill details, items, summary
│   │   ├── ItemsTable.jsx      # Add/remove items table
│   │   └── InvoicePreview.jsx  # Right panel — live invoice preview
│   ├── App.jsx          # Main app logic — state, PDF, print
│   ├── main.jsx         # React entry point
│   └── index.css        # Sky blue professional theme
├── public/
│   └── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js LTS](https://nodejs.org) — v18 or above
- [Git](https://git-scm.com)

### Installation

```bash
# Clone the repository
git remote add origin https://github.com/Shammas-tvr/magic-shelf-.git

# Go into the folder
cd magic-shelf-billing

# Install dependencies
npm install
```

### Run in Development

```bash
npm run electron:dev
```

This starts the app as a desktop window with live reload.

### Build `.exe` for Windows

```bash
set CSC_IDENTITY_AUTO_DISCOVERY=false && npm run electron:build
```

Find your installer at:
```
dist-electron/
└── Magic Shelf Billing 1.0.0.exe
```

---

## 🧾 How to Use

1. **Open the app** — invoice number and date are auto-filled
2. **Enter customer name**
3. **Select GST rate** from dropdown
4. **Add items** — name, quantity, rate — amount auto-calculates
5. **Add discount** (₹) if needed
6. **Review** the live invoice preview on the right
7. Click **💾 Save as PDF** — saves silently to `Desktop/Invoices/`
8. Click **🖨 Print Invoice** — first time select printer, then prints directly

---

## 📄 Invoice Naming Format

Every saved PDF is named automatically:

```
MS-001-20MAY26_CustomerName_20May2026.pdf
```

| Part | Meaning |
|---|---|
| `MS` | Magic Shelf |
| `001` | Bill number of the day |
| `20MAY26` | Date — 20 May 2026 |
| `CustomerName` | Customer's name |

---

## 🏪 Shop Details

| Field | Info |
|---|---|
| Shop Name | Magic Shelf |
| Type | Stationery & Gifts |
| Address | Virajpet Near Umer Biriyani, Kodagu, Karnataka 571218 |
| Phone | 7795291598 |

---

## ⚠️ Notes

- When sharing the `.exe` with someone, if Windows shows **"Windows protected your PC"**, click **"More info"** → **"Run anyway"** — this is normal for unsigned apps.
- Bills are saved to `Desktop/Invoices/` folder automatically — never lost.
- Invoice counter resets every new day automatically.

---

## 👨‍💻 Developer

Built with ❤️ using React + Electron