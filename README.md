# 🔐 Personal Vault — Finance Tracker

A full-stack personal finance tracker built with **React (Vite)**, **Node.js (Express)**, and **Supabase**.

Track income and expenses, view your balance at a glance, and visualize your spending with charts.

---

## 🧱 Tech Stack

| Layer      | Tech                          |
|------------|-------------------------------|
| Frontend   | React 18 + Vite               |
| Backend    | Node.js + Express             |
| Database   | Supabase (PostgreSQL)         |
| Auth       | Supabase Auth (email/password)|
| HTTP Client| Axios                         |
| Charts     | Recharts                      |
| Fonts      | Syne + DM Mono (Google Fonts) |

---

## 📁 Project Structure

```
personal-vault/
├── backend/
│   ├── routes/
│   │   └── transactions.js    # API route handlers
│   ├── server.js              # Express app entry point
│   ├── supabaseClient.js      # Supabase connection
│   ├── .env.example           # Environment variable template
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── transactions.js  # Axios API calls
│   │   ├── components/
│   │   │   ├── SignIn.jsx        # Auth form (sign in + sign up)
│   │   │   ├── Dashboard.jsx    # Balance cards + charts
│   │   │   ├── AddTransaction.jsx # Add/edit transaction form
│   │   │   └── TransactionList.jsx # Filterable transaction list
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # Supabase session management
│   │   ├── App.jsx              # Root component
│   │   ├── main.jsx             # React entry point
│   │   ├── supabaseClient.js    # Supabase client (frontend)
│   │   └── index.css            # All styles
│   ├── index.html
│   ├── vite.config.js
│   ├── .env.example
│   └── package.json
│
└── supabase_setup.sql           # Run this in Supabase SQL Editor
```

---

## 🚀 Setup Guide

### Step 1 — Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and sign in
2. Click **"New Project"** and fill in a name and database password
3. Wait for the project to be ready (~1 minute)
4. Go to **Settings → API** and copy:
   - **Project URL** (e.g. `https://xxxx.supabase.co`)
   - **anon / public key**

### Step 2 — Set Up the Database

1. In your Supabase dashboard, go to **SQL Editor**
2. Paste the contents of `supabase_setup.sql` and click **Run**
3. You should see the `transactions` table appear under **Table Editor**

### Step 3 — Configure the Backend

```bash
cd backend
cp .env.example .env
```

Edit `.env`:

```
PORT=5000
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
```

Install dependencies and start:

```bash
npm install
npm run dev     # development (with nodemon)
# or
npm start       # production
```

The backend runs at: **http://localhost:5000**

### Step 4 — Configure the Frontend

```bash
cd frontend
cp .env.example .env
```

Edit `.env`:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
VITE_API_BASE_URL=http://localhost:5000
```

Install dependencies and start:

```bash
npm install
npm run dev
```

The frontend runs at: **http://localhost:5173**

---

## 🔌 API Endpoints

| Method | Endpoint                    | Description                    |
|--------|-----------------------------|--------------------------------|
| GET    | `/`                         | Health check                   |
| POST   | `/transactions`             | Add a new transaction          |
| GET    | `/transactions/:user_id`    | Get all transactions for user  |
| DELETE | `/transactions/:id`         | Delete a transaction           |
| PUT    | `/transactions/:id`         | Update a transaction           |

### POST /transactions — Request Body

```json
{
  "title": "Monthly Salary",
  "amount": 50000,
  "type": "income",
  "user_id": "uuid-from-supabase-auth"
}
```

---

## ✨ Features

- **Authentication** — Sign up and sign in with email/password via Supabase Auth
- **Add Transactions** — Log income or expense with title and amount
- **Edit Transactions** — Update any existing transaction inline
- **Delete Transactions** — Remove transactions with confirmation
- **Dashboard** — Live-calculated balance, total income, and total expenses
- **Charts** — Pie chart (income vs expense) and bar chart (last 6 months)
- **Filters** — Filter by type (all/income/expense), search by name, filter by month
- **Responsive** — Works on mobile and desktop
- **Dark UI** — Sleek dark vault-inspired design

---

## 🗺️ How It Works

```
User (Browser)
    │
    ▼
React Frontend (Vite :5173)
    │   ├─ Supabase Auth → sign in / sign up / session
    │   └─ Axios → REST calls
    │
    ▼
Express Backend (:5000)
    │   └─ supabaseClient.js
    │
    ▼
Supabase (PostgreSQL)
    └─ transactions table (RLS enabled)
```

---

## 🐞 Troubleshooting

| Problem | Fix |
|---|---|
| "Could not load transactions" | Make sure `npm run dev` is running in `backend/` |
| "Missing Supabase env vars" | Check your `.env` files in both `backend/` and `frontend/` |
| Can't sign in after sign up | Check your Supabase Auth settings — you may need to confirm your email or disable email confirmation in **Authentication → Settings** |
| CORS error | Make sure the backend CORS config includes `http://localhost:5173` |
| RLS blocking queries | Re-run `supabase_setup.sql` and verify policies exist in **Authentication → Policies** |

---

## 📌 Disable Email Confirmation (Recommended for Development)

In Supabase Dashboard → **Authentication → Settings** → turn OFF **"Enable email confirmations"** so you can sign in immediately after creating an account.
