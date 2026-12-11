# FitZone – Full-Stack Gym Membership Platform

**Tagline:** *Transform Your Body. Transform Your Life.*

FitZone is a responsive, full-stack gym membership web application where users can register, log in, browse membership plans, purchase subscriptions securely using Razorpay Test Mode, and manage their memberships and payment history. Administrators can manage users, membership plans, subscriptions, and verified revenue from a dedicated console.

---

## Features

- **Public Website:** Responsive landing page (Hero, About, 6 Gym Facilities, Trainers, Why Choose FitZone, Membership Preview, Testimonials, Contact) and dedicated Membership Plans comparison & FAQ page.
- **Authentication & Security:** JWT authentication stored in HTTP-only cookies, `bcryptjs` password hashing, Helmet security headers, CORS, API rate limiting, and role-based route protection (`USER` / `ADMIN`).
- **Membership & Subscription Engine:** Backend-enforced pricing from MongoDB, plan snapshots, calendar-month duration calculations, active membership queuing (`ACTIVE` → `SCHEDULED`), and overlap prevention.
- **Razorpay Test Mode Integration:** Backend order creation, HMAC-SHA256 payment signature verification, raw-body webhook signature verification, and idempotent payment processing.
- **Dashboards:** User Dashboard (active/scheduled/pending memberships, remaining days, profile editor, payment history) and Admin Dashboard (KPI stats, searchable user/plan/subscription/payment management).

---

## Technology Stack

| Layer | Technology |
| :--- | :--- |
| Frontend | React.js (JavaScript), Vite, React Router, Axios, CSS3 |
| Backend | Node.js, Express.js (JavaScript) |
| Database | MongoDB Atlas, Mongoose |
| Auth | JSON Web Tokens (JWT), `bcryptjs`, HTTP-only cookies |
| Payments | Razorpay (Test Mode) |

---

## Project Folder Structure

```text
FitZone/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── .env.example
│   ├── app.js
│   ├── package.json
│   └── server.js
├── design-preference/
├── .gitignore
├── PROJECT-STATUS.md
├── prd.md
└── README.md
```

---

## Prerequisites

- **Node.js** v18+ and **npm**
- **MongoDB Atlas** cluster & connection string
- **Razorpay** account (Test Mode Key ID, Key Secret, and Webhook Secret)

---

## Installation & Local Setup

### 1. Clone the repository
```bash
git clone <your-github-repo-url>
cd FitZone
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```
Edit `backend/.env` with your local credentials:
- `PORT=5000`
- `NODE_ENV=development`
- `MONGODB_URI` — MongoDB Atlas connection string
- `JWT_SECRET` — strong random secret
- `JWT_EXPIRES_IN=7d`
- `CLIENT_URL=http://localhost:5173`
- `RAZORPAY_KEY_ID` — Razorpay Test Mode Key ID (`rzp_test_...`)
- `RAZORPAY_KEY_SECRET` — Razorpay Test Mode Key Secret
- `RAZORPAY_WEBHOOK_SECRET` — Razorpay Webhook Secret
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME` — for seeding the initial Admin account

Seed default membership plans (`Monthly`, `Half-Yearly`, `Annual`) and your Admin account:
```bash
node utils/seedMemberships.js
node utils/seedAdmin.js
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
cp .env.example .env
```
Edit `frontend/.env`:
- `VITE_API_BASE_URL=http://localhost:5000/api`
- `VITE_RAZORPAY_KEY_ID=rzp_test_...` (same public Test Mode Key ID as backend)

---

## Development & Build Commands

### Backend
```bash
cd backend
npm run dev     # Start with nodemon
npm start       # Start production server
```

### Frontend
```bash
cd frontend
npm run dev     # Start Vite dev server (http://localhost:5173)
npm run build   # Build production bundle into frontend/dist/
npm run preview # Preview production build locally
```

---

## API Overview

- **Health:** `GET /api/health`
- **Auth:** `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`, `PATCH /api/auth/profile`
- **Memberships:** `GET /api/memberships`, `GET /api/memberships/:id`
- **Subscriptions:** `POST /api/subscriptions`, `GET /api/subscriptions/my`
- **Payments:** `POST /api/payments/create-order`, `POST /api/payments/verify`, `POST /api/payments/webhook`, `GET /api/payments/my`
- **Admin (JWT + `ADMIN` role):**
  - `GET /api/admin/dashboard`
  - `GET /api/admin/users`, `PATCH /api/admin/users/:id/status`
  - `GET /api/admin/memberships`, `POST /api/admin/memberships`, `PUT /api/admin/memberships/:id`, `PATCH /api/admin/memberships/:id/status`
  - `GET /api/admin/subscriptions`
  - `GET /api/admin/payments`

---

## Deployment Preparation (Render & Vercel)

### Backend on Render
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:** Set `NODE_ENV=production`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_URL=https://your-frontend-domain.vercel.app`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`.

### Frontend on Vercel
- **Root Directory:** `frontend`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables:** Set `VITE_API_BASE_URL=https://your-backend-domain.onrender.com/api` and `VITE_RAZORPAY_KEY_ID`.

### MongoDB Atlas & Razorpay
- Whitelist Render's outbound IPs (or `0.0.0.0/0` for Atlas network access) in MongoDB Atlas.
- Configure your Razorpay Webhook URL to `https://your-backend-domain.onrender.com/api/payments/webhook` for `payment.captured`, `order.paid`, and `payment.failed` events.
