# Billing UI – Review Details Page

A pixel-perfect React.js implementation of the billing checkout screen.

## Tech Stack
- **React 18** – component-based UI
- **lucide-react** – icon library
- **CSS Modules (plain CSS)** – scoped styles per component
- **Google Fonts** – DM Sans + DM Mono

## Project Structure

```
billing-ui/
├── public/
│   └── index.html           # Root HTML with Google Fonts link
├── src/
│   ├── components/
│   │   ├── Header.jsx       # Top nav: search, upgrade, create campaign
│   │   ├── Header.css
│   │   ├── BillingForm.jsx  # Left panel: billing info form
│   │   ├── BillingForm.css
│   │   ├── OrderSummary.jsx # Right panel: plan, coupons, totals
│   │   └── OrderSummary.css
│   ├── App.js               # Root layout: header + two-column grid
│   ├── App.css
│   ├── index.js             # React entry point
│   └── index.css            # Global CSS variables + resets
└── package.json
```

## How to Run

### Prerequisites
- Node.js v16+ (https://nodejs.org)
- npm v7+ (comes with Node.js)

### Steps

```bash
# 1. Navigate into the project folder
cd billing-ui

# 2. Install dependencies
npm install

# 3. Start development server
npm start
```

The app opens at **http://localhost:3000** automatically.

### Production Build

```bash
npm run build
```

Outputs optimised static files to the `build/` folder — ready for deployment.

## Features Implemented

| Feature | Detail |
|---|---|
| Responsive grid | Two-column desktop, stacked on mobile |
| Billing form | 10 fields, 2-col grid, real validation states |
| State → City | City dropdown auto-populates based on selected state |
| Wallet toggle | Apply/Remove wallet balance updates the total live |
| Coupon selection | Radio-style toggle on WELCOME20 / ANNUAL50 |
| Coupon input | Manual coupon code entry + Apply button |
| Live totals | Subtotal, GST (18%), wallet deduction, final total |
| Upgrade button | Orange, with star icon |
| Create Campaign | Blue, with plus icon |
| Interactive states | Focus rings on inputs, hover on all buttons |

## Colour Reference

| Token | Value | Used For |
|---|---|---|
| `--blue-primary` | `#2563EB` | CTA buttons, links, selected states |
| `--orange` | `#F59E0B` | Upgrade button |
| `--gray-100` | `#F3F4F6` | Page background |
| `--gray-200` | `#E5E7EB` | Borders, dividers |
| `--gray-900` | `#111827` | Primary text |
