# PMFME Machinery Investment & EMI Calculator
### Special Edition for Khadhya Khurak 2026 Exhibition
**Powered by Keyur Food Solutions · DRP Keyurkumar Patel (+91 9638604860)**

---

## 🌟 Overview

This repository contains the official **PMFME Machinery Investment & EMI Calculator**, specially customized for the **Khadhya Khurak 2026** Food Processing Exhibition in Gujarat and aligned with the official guidelines of the **Pradhan Mantri Formalisation of Micro food processing Enterprises (PMFME) Scheme** (Ministry of Food Processing Industries, Government of India).

The calculator is styled to match the design system, header, bilingual support (English & Gujarati), and dark/light themes of Keyur Food Solutions' portal at [https://keyurfoodsolutions.github.io/PMFME/](https://keyurfoodsolutions.github.io/PMFME/).

---

## 📁 Files in This Workspace

| File | Description |
| :--- | :--- |
| **`PMFME_Calculator.html`** | Primary production-ready standalone calculator web application. |
| **`index.html`** | Root entry point for instant hosting on GitHub Pages, Netlify, or local browsers. |
| **`Code.gs`** | Complete Google Apps Script backend to automatically create and receive leads into Google Sheets. |
| **`Khadhya-Khurak-2026.png`** | High-resolution official logo for the Khadhya Khurak 2026 event. |
| **`pmfme-logo.png`** | Official Ministry PMFME scheme emblem. |
| **`mofpi-logo.png`** | Official Ministry of Food Processing Industries (MoFPI) emblem. |
| **`keyurbhai.png`** | Keyurkumar Patel (Certified District Resource Person - DRP Gujarat) profile brandmark. |
| **`style.css`** | Shared design system and stylesheet from the Keyur Food Solutions portal. |

---

## 📐 PMFME Guidelines & Financial Math Implemented

1. **Credit-Linked Capital Subsidy (35% with ₹10 Lakhs Cap):**
   - For eligible individual micro-enterprises, the scheme provides **35% credit-linked capital subsidy** on eligible project cost.
   - Statutory maximum ceiling: **₹10,00,000 (₹10 Lakhs) per unit**.
   - *Sweet Spot:* At a project cost of **₹28,57,143**, the 35% calculation hits the exact maximum ₹10 Lakhs cap. Projects above this amount receive the maximum ₹10 Lakhs subsidy.

2. **Beneficiary Contribution (Own Equity):**
   - Minimum **10%** of the eligible project cost must be contributed by the applicant/promoter.

3. **Bank Finance (Term Loan):**
   - Illustrative bank finance covers up to **90%** of the project cost.

4. **Why Subsidy is NOT Deducted Upfront from Bank EMI (Back-Ended Subsidy):**
   - In accordance with PMFME scheme guidelines, the capital subsidy is **credit-linked and back-ended**.
   - Upon loan disbursement, the subsidy is sanctioned by the government and maintained in a **Subsidy Reserve Fund Account (SRFA)** with the financing bank.
   - It is not deducted upfront from the term loan principal. Therefore, the monthly bank EMI is calculated on the initial bank finance (90%).
   - Following a lock-in period (typically 3 years) and verification of commercial operation, the subsidy amount is adjusted against the loan balance, reducing the final repayment duration.

5. **Reducing-Balance Monthly EMI Formula:**
   $$\text{EMI} = P \times r \times \frac{(1+r)^n}{(1+r)^n - 1}$$
   - $P$ = Illustrative Bank Finance (90% of project cost)
   - $r$ = Monthly interest rate ($\text{Annual Rate} / 1200$) (Default: 11.0% p.a.)
   - $n$ = Total months ($\text{Tenure Years} \times 12$) (Default: 5 Years / 60 Months)

---

## 🚀 Key Features

- **Co-Branded Exhibition Header:** Featuring Khadhya Khurak 2026 logo, PMFME emblem, MoFPI emblem, and Keyur Food Solutions brandmark.
- **Bilingual Interface:** Full one-click switcher for **English** and **ગુજરાતી (Gujarati)**.
- **Theme Switching:** Instant toggle between **Light Mode** and **Dark Mode** (saved in `localStorage`).
- **Real-Time Reactive Sliders & Presets:** Quick preset buttons for ₹5L, ₹10L, ₹20L, ₹28.57L (Max Subsidy Cap), ₹50L, and ₹1 Crore.
- **43+ Gujarat Food Processing Industries:** Covers Bakery, Namkeen, Spices, Oil Extraction, Dairy & Paneer, Khakhra/Thepla, Ready-to-Eat, Dehydration, etc.
- **33 Gujarat Districts:** Full district dropdown for easy selection.
- **Indian Number to Words:** Live conversion of amounts into words (e.g. *₹ 28,57,143 → Twenty-Eight Lakh Fifty-Seven Thousand One Hundred Forty-Three Rupees*).
- **Interactive Financing Stack:** Visual progress bar dividing equity (10%), subsidy (35%), and bank loan.
- **Amortization Schedule:** Year-by-year principal, interest, and remaining balance breakdown.
- **WhatsApp Share:** Pre-formatted message sharing complete quote and official disclaimer.
- **Direct DRP Inquiry:** Direct one-click lead dispatch to DRP Keyurkumar Patel (+91 9638604860).
- **Executive PDF / Print Slip:** Formatted for A4 quotation printing with signature lines.
- **Automated Google Sheets Capture:** Saves leads to Google Sheets via Google Apps Script.

---

## 📊 Google Sheets Setup Guide

Follow these simple steps to connect the calculator to your Google Spreadsheet:

1. **Open Google Apps Script:**
   - Go to [script.google.com](https://script.google.com) and click **New Project**.
2. **Paste Code:**
   - Open `Code.gs` from this folder, copy all code, and replace the contents in the Apps Script editor.
3. **Verify Admin Email:**
   - Ensure `ADMIN_EMAIL` is set to `"aaranpatel2904@gmail.com"` in `CONFIG`.
4. **Run Automatic Setup:**
   - In the toolbar dropdown, select the function `setupSheet` and click **Run**.
   - Review and grant Google permissions when prompted.
   - This automatically creates the spreadsheet named **"PMFME Calculator - Applicant Leads (Khadhya Khurak 2026)"**, formats all column headers, freezes the top row, and shares edit access with your email.
5. **Deploy as Web App:**
   - Click **Deploy → New deployment**.
   - Select type: **Web app**.
   - **Execute as:** `Me (your email)`
   - **Who has access:** `Anyone`
   - Click **Deploy** and copy the Web App URL (ends in `/exec`).
6. **Connect to Calculator:**
   - In `PMFME_Calculator.html`, click on **"Google Sheets Integration"** at the bottom.
   - Paste your `/exec` URL into the input field and click **Save & Test**. It is saved in browser storage!

---

## 📞 Support & Inquiries

For official PMFME registration, DPR (Detailed Project Report) preparation, bank loan sanction assistance, and FSSAI consultancy across Gujarat:
- **Consultant:** Keyurkumar Patel (District Resource Person - DRP)
- **Firm:** Keyur Food Solutions
- **Mobile / WhatsApp:** [+91 9638604860](tel:+919638604860)
- **Website:** [https://keyurfoodsolutions.github.io/PMFME/](https://keyurfoodsolutions.github.io/PMFME/)
