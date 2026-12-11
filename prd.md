# FITZONE – PRODUCT REQUIREMENTS DOCUMENT

**Version:** 1.0  
**Project Type:** Full-Stack Gym Membership Website  
**Release:** MVP (Minimum Viable Product)

---

## 1. Project Overview

FitZone is a responsive gym membership website where users can register, log in, explore membership plans, purchase memberships using Razorpay, and manage their subscriptions.

An admin can manage users, membership plans, and payment records.

---

## 2. Technology Stack

| Layer | Technology |
| :--- | :--- |
| Frontend | React.js + Vite |
| Styling | CSS3 |
| Routing | React Router |
| API Requests | Axios |
| Backend | Node.js + Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT + bcrypt |
| Payment | Razorpay |
| Development | Google Antigravity |

> **Note:** Use JavaScript, not TypeScript. Do not use Tailwind CSS.

---

## 3. User Roles

### User
- Register and log in.
- View membership plans.
- Purchase memberships.
- Make online payments.
- View current membership.
- Check expiry date.
- View payment history.
- Update profile.
- Log out.

### Admin
- Log in to admin dashboard.
- View registered users.
- Add and edit membership plans.
- Activate or deactivate plans.
- View subscriptions.
- View payment transactions.

> **Security Rule:** Admin accounts must be created securely and cannot be created through public registration.

---

## 4. Website Pages

### A. Public Website

**Home Page**
- Navbar with logo and navigation.
- Hero section.
- About FitZone.
- Gym facilities.
- Membership preview.
- Contact information.
- Footer.

**Membership Page**

Display three membership plans:

| Plan | Duration | Sample Price |
| :--- | :--- | ---: |
| Monthly | 1 Month | ₹999 |
| Half-Yearly | 6 Months | ₹4,999 |
| Annual | 12 Months | ₹8,999 |

- Prices are configurable by admin.
- Each card must display plan name, price, duration, features, and purchase button.

### B. Authentication

**Registration**
- Full name.
- Email.
- Phone number.
- Password.
- Confirm password.

**Login**
- Email.
- Password.

**Requirements:**
- Unique email.
- Password hashing using bcrypt.
- JWT authentication.
- Secure cookies.
- Protected routes.
- Role-based authorization.
- Logout.

### C. User Dashboard

Display:
- Welcome message.
- User profile.
- Current membership.
- Membership status.
- Start date.
- Expiry date.
- Remaining days.
- Payment history.
- Explore Membership button.

If the user has no membership, show an appropriate empty state.

### D. Admin Dashboard

Display:
- Total users.
- Active memberships.
- Expired memberships.
- Total verified revenue.

Provide basic management pages for:
- Users.
- Membership Plans.
- Subscriptions.
- Payments.

Use simple searchable tables instead of advanced analytics.

---

## 5. Membership Business Logic

- Only active plans can be purchased.
- Prices must be fetched from MongoDB on the backend.
- Never trust frontend-submitted prices.
- Membership duration must be calculated on the backend.
- Store purchased plan details as a snapshot.
- Membership starts only after verified payment.
- If a user already has an active membership, a new membership starts after the existing membership expires.
- Do not allow overlapping subscriptions.

**Membership Statuses:**
- `PENDING`
- `ACTIVE`
- `SCHEDULED`
- `EXPIRED`
- `CANCELLED`

Use calendar-month calculations for six-month and twelve-month memberships.

---

## 6. Razorpay Payment Integration

**Payment Workflow:**

1. User selects a membership.
2. Backend validates the selected plan.
3. Backend creates a pending subscription.
4. Backend creates a Razorpay order.
5. Frontend opens Razorpay Checkout.
6. User completes payment.
7. Frontend sends payment response to backend.
8. Backend verifies Razorpay signature.
9. Backend confirms the order and payment status.
10. Subscription becomes `ACTIVE` or `SCHEDULED`.
11. Dashboard displays the membership.

**Requirements:**
- Use Razorpay Test Mode during development.
- Never expose Razorpay Key Secret.
- Verify payment signatures on the backend.
- Implement webhook signature verification.
- Prevent duplicate payment processing.
- Failed payments must not activate memberships.
- Frontend success messages must never be treated as payment verification.

---

## 7. Database Collections

Create four primary collections.

### `Users`
- `name`
- `email`
- `phone`
- `password`
- `role`
- `status`
- `timestamps`

### `Memberships`
- `name`
- `description`
- `durationValue`
- `durationUnit`
- `price`
- `features`
- `isActive`
- `timestamps`

### `Subscriptions`
- `userId`
- `membershipId`
- `planSnapshot`
- `startDate`
- `endDate`
- `status`
- `timestamps`

### `Payments`
- `userId`
- `subscriptionId`
- `razorpayOrderId`
- `razorpayPaymentId`
- `amount`
- `currency`
- `status`
- `verifiedAt`
- `timestamps`

Use unique indexes for `email`, Razorpay order ID (`razorpayOrderId`), and non-null Razorpay payment ID (`razorpayPaymentId`).

---

## 8. API Endpoints

### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

### Membership
- `GET /api/memberships`
- `GET /api/memberships/:id`
- `POST /api/admin/memberships`
- `PUT /api/admin/memberships/:id`
- `PATCH /api/admin/memberships/:id/status`

### Subscriptions
- `POST /api/subscriptions`
- `GET /api/subscriptions/my`
- `GET /api/admin/subscriptions`

### Payments
- `POST /api/payments/create-order`
- `POST /api/payments/verify`
- `POST /api/payments/webhook`
- `GET /api/payments/my`
- `GET /api/admin/payments`

### Admin
- `GET /api/admin/dashboard`
- `GET /api/admin/users`
- `PATCH /api/admin/users/:id/status`

> All admin APIs must use authentication and role authorization middleware.

---

## 9. Project Folder Structure

```text
FitZone/
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── context/
│   │   ├── services/
│   │   ├── routes/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── docs/
│   └── PRD.md
│
├── .gitignore
└── README.md
```

---

## 10. Environment Variables

### Frontend
- `VITE_API_BASE_URL`
- `VITE_RAZORPAY_KEY_ID`

### Backend
- `PORT`
- `MONGODB_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`
- `RAZORPAY_WEBHOOK_SECRET`
- `CLIENT_URL`
- `NODE_ENV`

Create `.env.example` files. Never commit actual secrets.

---

## 11. UI/UX Requirements

- **Brand:** FITZONE
- **Tagline:** Transform Your Body. Transform Your Life.

### Color Palette

| Role | Hex |
| :--- | :--- |
| Warm Cream | `#F8F1E8` |
| Light Beige | `#EBD9C5` |
| Burnt Orange | `#D9682F` |
| Terracotta | `#B95B38` |
| Chocolate Brown | `#563323` |
| Muted Brown | `#785B49` |
| Card Background | `#FFFCF7` |
| Border | `#E5D5C5` |

**IMPORTANT:**
- Do not use black theme.
- Do not use navy blue.
- Maintain cream, orange, and brown colors.
- Use professional gym photography.
- Use reusable components.
- Maintain consistent typography and spacing.
- Design responsive layouts.

---

## 12. Security Requirements

- Hash passwords.
- Protect APIs using authentication middleware.
- Implement role-based authorization.
- Validate incoming data.
- Use Helmet and rate limiting.
- Configure CORS.
- Secure cookies.
- Protect API secrets.
- Verify Razorpay payments and webhooks.
- Never trust frontend payment status.

---

## 13. Development Phases

### Phase 1: Project Setup
Create frontend, backend, folder structure, and configurations.

### Phase 2: Frontend
Build home page, authentication screens, membership page, and dashboards using CSS.

### Phase 3: Backend and Database
Configure Express, MongoDB, models, and APIs.

### Phase 4: Authentication
Implement registration, login, logout, and protected routes.

### Phase 5: Membership
Implement dynamic membership plans and subscription management.

### Phase 6: Payment
Implement Razorpay orders, Checkout, signature verification, and webhooks.

### Phase 7: Admin
Implement user, plan, subscription, and payment management.

### Phase 8: Testing
Test authentication, memberships, payment workflows, and responsive design.

---

## 14. Acceptance Criteria

The MVP is complete when:

1. User registration and login work.
2. Users can browse three membership plans.
3. Users can purchase memberships.
4. Razorpay Test Mode payment works.
5. Backend verifies payments securely.
6. Membership activates only after verification.
7. Users can see membership expiry.
8. Users can view payment history.
9. Admin can manage plans and users.
10. Admin can view payments and subscriptions.
11. All protected routes work correctly.
12. Website is responsive.
13. No secrets are exposed.

---

## 15. AI Coding Agent Instructions

The AI coding agent must:

1. Read this PRD before starting development.
2. Implement the project phase by phase.
3. Use JavaScript, React, Express, and CSS.
4. Avoid unnecessary dependencies.
5. Follow the specified folder structure.
6. Reuse components.
7. Preserve the approved Google Stitch design.
8. Never expose private credentials.
9. Never fake payment verification.
10. Avoid unnecessary features outside MVP scope.
11. Review code after each phase.
12. Maintain a `PROJECT-STATUS.md` file.
13. Report completed and pending tasks.
14. Do not claim features are complete without verification.

Do not generate the entire application in one operation. Complete one phase, review it, and proceed to the next.

---

**FINAL GOAL:** Build a functional, secure, and responsive FitZone gym membership website with authentication, membership purchasing, Razorpay payments, and basic administration.
