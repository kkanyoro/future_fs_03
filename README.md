# Edgewalk | High-End E-Commerce Ecosystem

**Edgewalk** is a minimalist, performance-driven e-commerce platform designed for high-end sneakers and formal footwear. Built with a modular architecture, it bridges a sleek Next.js storefront with a robust Node.js administrative command center.

---

## Tech Stack

### Frontend
- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS (Custom "Urban Horizon" Palette)
- **State Management:** React Context API (Cart & Admin)
- **Icons:** Lucide React

### Backend
- **Runtime:** Node.js & Express
- **Database:** MySQL
- **Authentication:** JWT (JSON Web Tokens)
- **Security:** Dotenv & Middleware-based Route Protection

---

## Key Features

- **Modular Admin Dashboard:** Centralized management for inventory (CRUD) and order tracking.
- **Secure Terminal Access:** Protected admin routes using JWT-signed authorization.
- **Dynamic Catalog:** Real-time filtering by category (Sneakers/Formal) and search.
- **WhatsApp Checkout:** Seamless transition from browsing to direct customer-to-owner sales.
- **Responsive Navigation:** Optimized mobile menu with brand-aligned white overlays and backdrop blurring.

---

## Project Structure

```text
.
├── frontend/               # Next.js Application
│   ├── app/                # App Router (Pages & Layouts)
│   ├── components/         # Modular UI Components
│   └── context/            # Global State (Cart, Auth)
└── backend/                # Express API
    ├── controllers/        # Business Logic
    ├── routes/             # API Endpoints
    ├── middleware/         # Auth & Security
    └── config/             # DB Connections

```

---

## Environment Variables

### Backend (.env)

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=edgewalk_db
JWT_SECRET=your_secret_key
ADMIN_PASSWORD=your_admin_access_key

```

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api

```

---

## Quick Start

### 1. Setup Database

Import the provided schema into your MySQL instance to initialize the `products` and `orders` tables.

### 2. Launch Backend

```bash
cd backend
npm install
node index.js

```

### 3. Launch Frontend

```bash
cd frontend
npm install
npm run dev

```

---

## License

Personal Project - **K Kanyoro** © 2026