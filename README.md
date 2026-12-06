# Prince Kumar — Dynamic Full Stack Portfolio & Admin CMS

A **100% dynamic** portfolio built with **Next.js (App Router, Tailwind CSS v4, Framer Motion)** on the frontend and **Node.js + Express.js + MongoDB (Mongoose)** on the backend, modeled after `portfolio-kappa-three-77.vercel.app` with an integrated **JWT-protected Admin Dashboard** (`/admin`).

All sections — **Hero, Tech Marquee, Services, About Bio, Skills, Experience, Education, Achievements, Projects, Contact Details, Social Links, Photos/Resume PDF, and Contact Form Inbox** — are stored in and served dynamically from MongoDB.

## Project Structure

```text
prince-portfolio/
├── backend/                     # Node.js + Express.js + MongoDB CMS API
│   ├── api/
│   │   └── index.js                   # Vercel Serverless Function entrypoint
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js                  # Mongoose connection & status
│   │   │   └── env.js                 # Centralized .env variables (PORT, MONGODB_URI, CORS, JWT, SMTP)
│   │   ├── controllers/
│   │   │   ├── adminController.js     # Admin overview, profile, upload & seed
│   │   │   ├── authController.js      # Admin JWT login, profile, password update
│   │   │   ├── contactController.js   # Public inquiry + admin inbox status/delete
│   │   │   ├── marqueeController.js   # Hero Marquee icons CRUD
│   │   │   ├── portfolioController.js # Public dynamic MongoDB read API & bootstrap
│   │   │   ├── projectController.js   # Projects CRUD
│   │   │   └── serviceController.js   # Services CRUD
│   │   ├── middleware/
│   │   │   ├── auth.js                # JWT verification middleware
│   │   │   ├── errorHandler.js        # Global Express error handler
│   │   │   ├── rateLimiter.js         # Contact & auth rate limiters
│   │   │   └── upload.js              # Multer disk storage (/uploads)
│   │   ├── models/                    # Admin, Profile, MarqueeIcon, Service, Project, ContactMessage
│   │   ├── routes/
│   │   │   ├── index.js               # Main /api router
│   │   │   ├── publicRoutes.js        # /health, /portfolio, /projects, /contact
│   │   │   ├── authRoutes.js          # /auth/*
│   │   │   └── adminRoutes.js         # /admin/* protected CRUD & upload routes
│   │   ├── seeds/
│   │   │   ├── resumeSeedData.js      # Initial resume data for first-time MongoDB bootstrap
│   │   │   └── seed.js                # CLI MongoDB seeder (npm run seed)
│   │   ├── utils/
│   │   │   └── helpers.js             # Shared requireMongo & slugify helpers
│   │   ├── app.js                     # Express app, Helmet/CORS/JSON/static middleware & routes
│   │   └── server.js                  # Server bootstrap (env, DB connect, default seed, listen)
│   ├── uploads/                       # Uploaded images, icons & PDFs
│   ├── .env.example
│   ├── package.json
│   └── vercel.json                    # Vercel serverless routing & uploads bundling
└── frontend/                    # Next.js 15 + Tailwind CSS v4 + Framer Motion (Pure JS)
    ├── public/
    │   ├── images/                    # Default portraits & project mockups
    │   └── Prince_Kumar_Resume.pdf
    ├── src/
    │   ├── app/
    │   │   ├── admin/
    │   │   │   ├── login/page.jsx     # Admin JWT Login
    │   │   │   └── page.jsx           # Left-Sidebar Admin CMS shell
    │   │   ├── globals.css
    │   │   ├── layout.jsx
    │   │   └── page.jsx               # Dynamic server-rendered portfolio (force-dynamic)
    │   ├── components/
    │   │   ├── admin/                 # AdminSidebar, DashboardOverview, ProfileEditor, ResumeTabsEditor, ServicesManager, ProjectsManager, ContactsInbox, SecuritySettings
    │   │   ├── layout/                # BackgroundBlobs, Footer, Navbar, ThemeProvider
    │   │   └── sections/              # HeroSection, ServicesSection, AboutSection, PortfolioSection, ContactSection
    │   ├── config/
    │   │   └── env.js                 # Centralized .env API URL config (NEXT_PUBLIC_API_URL)
    │   ├── constants/
    │   │   └── admin.js               # Admin tab titles & empty starter profile schema
    │   └── lib/api.js
    ├── .env.example
    ├── jsconfig.json
    ├── next.config.mjs
    ├── .env.local
    ├── package.json
    └── vercel.json                    # Vercel Next.js project config
```

## Setup & Run Locally

### 1. Prerequisites
- **Node.js** (v18+ or v20+) and **npm**
- **MongoDB** (local MongoDB Community Server or MongoDB Atlas URI in `backend/.env`)

### 2. Start the Backend (Port 5000)
```bash
cd backend
npm install
# Optional: seed MongoDB explicitly (auto-creates default Admin & seeds empty DB on startup)
npm run seed
npm run dev
```

### 3. Start the Frontend (Port 3000)
```bash
cd frontend
npm install
npm run dev
```

- **Public Portfolio**: `http://localhost:3000`
- **Admin Dashboard**: `http://localhost:3000/admin` (Login at `/admin/login`)
- **Default Admin Credentials** (defined in `backend/.env`):
  - Email: `pk8645595@gmail.com`
  - Password: `Prince@2026` *(change from Admin -> Settings after first login)*

## API Endpoints
- `GET /api/health` — Backend & MongoDB health status
- `GET /api/portfolio` — Dynamic profile, marqueeIcons, services & projects from MongoDB
- `POST /api/contact` — Submit inquiry from Contact Me form
- `POST /api/auth/login` — Admin JWT login
- `PUT /api/auth/password` — Update admin password (Bearer token)
- `GET /api/admin/overview` — Admin dashboard overview & inbox
- `PUT /api/admin/profile` — Update Hero, Contact, About, Skills, Experience, Education, Achievements
- `GET|POST|PUT|DELETE /api/admin/marquee-icons` — Manage Hero Marquee Tech Icons
- `POST|PUT|DELETE /api/admin/services` — Manage Services
- `POST|PUT|DELETE /api/admin/projects` — Manage Projects
- `PATCH|DELETE /api/admin/contacts/:id` — Manage Contact Inbox
- `POST /api/admin/upload` — Upload portraits, project screenshots, or resume PDF
- `POST /api/admin/seed` — Bootstrap/reset MongoDB from resume defaults

## Deploy on Vercel (Frontend + Backend)

Deploy this monorepo on Vercel as **two separate Vercel projects** from the same GitHub repository:

### 1. Deploy Backend on Vercel
- **Root Directory**: `backend`
- **Environment Variables**:
  - `MONGODB_URI` — MongoDB Atlas URI
  - `CLIENT_ORIGIN` — Your deployed frontend URL (e.g. `https://prince-portfolio.vercel.app`, or `*`)
  - `JWT_SECRET` — Strong random JWT secret
  - `ADMIN_EMAIL` & `ADMIN_PASSWORD`
- `backend/vercel.json` routes all requests to `backend/api/index.js` and bundles `uploads/**`.

### 2. Deploy Frontend on Vercel
- **Root Directory**: `frontend`
- **Framework Preset**: `Next.js`
- **Environment Variables**:
  - `NEXT_PUBLIC_API_URL` — Your deployed Vercel backend URL (e.g. `https://prince-portfolio-api.vercel.app`, no trailing slash)
