# 🎮 Hobby Heaven Orders

A clean, zero-cost order management and label printing system for small COD businesses.

**Stack:** Next.js · Firebase Firestore · Tailwind CSS · Vercel

---

## ✅ Features

| Feature | Details |
|---|---|
| Add Order | Customer name, phone, address, product, qty, COD amount |
| Auto Order ID | Sequential `HH-001`, `HH-002`, `HH-003` … |
| Print Label | Printable courier label (works with thermal printers) |
| Dashboard | Table with search, filter, status update |
| Status Tracking | Pending → Shipped → Delivered |
| Export Excel | Daily / Weekly / Monthly / All Time — 5 sheets incl. Summary |

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/hobby-heaven.git
cd hobby-heaven
npm install
```

### 2. Set up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project (free Spark plan is fine)
3. Enable **Firestore Database** (start in test mode)
4. Go to **Project Settings → General → Your apps → Add web app**
5. Copy the config values

### 3. Configure Environment

```bash
cp .env.example .env.local
# Edit .env.local and paste your Firebase values
```

### 4. Run Locally

```bash
npm run dev
# Open http://localhost:3000
```

---

## 🏗️ Folder Structure

```
/hobby-heaven
 ├── /pages
 │    ├── index.js        ← Order Form (New Order)
 │    ├── orders.js       ← Dashboard (All Orders)
 │    └── _app.js         ← Global wrapper + Toast
 │
 ├── /components
 │    ├── Navbar.js        ← Top navigation
 │    ├── OrderForm.js     ← Add new order
 │    ├── OrderTable.js    ← Orders list + status update
 │    ├── Label.js         ← Print modal
 │    └── StatCard.js      ← Dashboard metric cards
 │
 ├── /lib
 │    ├── firebase.js      ← Firestore helpers
 │    └── exportExcel.js   ← Excel export logic
 │
 ├── /styles
 │    └── globals.css      ← Tailwind + print styles
 │
 ├── .env.example          ← Environment template
 └── tailwind.config.js
```

---

## ☁️ Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → Import project
3. Add your `.env.local` values in **Vercel → Settings → Environment Variables**
4. Deploy — it's live! 🚀

---

## 🔒 Firebase Security Rules (Recommended)

After testing, update your Firestore rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /orders/{orderId} {
      allow read, write: if true; // Replace with auth check for production
    }
  }
}
```

---

## 📦 Excel Export Structure

The downloaded `.xlsx` has **5 sheets**:
- **All Orders** — every order ever
- **Monthly** — current calendar month
- **Weekly** — last 7 days
- **Daily** — today only
- **Summary** — totals + revenue breakdown across all periods

---

## 🖨️ Label Printing Tips

- Use **Chrome** → Print → **Save as PDF** for digital records
- For thermal printers: set paper size to `80mm × 100mm`
- The label is CSS print-media isolated — only the label prints, nothing else

---

## 📱 Tech Stack

| Tech | Why |
|---|---|
| Next.js 14 | File-based routing, zero config |
| Firebase Firestore | Free tier: 50k reads/day, 20k writes/day |
| Tailwind CSS | Utility-first, no CSS files needed |
| xlsx (SheetJS) | Excel generation, no server needed |
| react-hot-toast | Beautiful, lightweight notifications |
| Vercel | Free hosting, auto-deploys from GitHub |

---

> Built with ❤️ for Hobby Heaven
