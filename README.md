# Mohan Vechangi — Full-Stack Developer (MERN Stack) Portfolio

A personal developer portfolio built on the **MERN Stack** (MongoDB, Express.js, React.js, Node.js) with a **futuristic dark cyber theme** (`#080B1A`, `#2563EB`, `#00E5FF`, `#8B5CF6`).

Designed for **Mohan Vechangi**, Aspiring Full-Stack Developer, AAROHAN AI Fellow 2026, and Hackathon Winner at ITDA Paderu.

---

## 🌟 Key Features & Architecture

- **Visual Theme & Aesthetics**:
  - Futuristic Dark Theme: Deep Navy (`#080B1A`), Royal Blue (`#2563EB`), Electric Cyan (`#00E5FF`), Purple (`#8B5CF6`), Crisp Off-White (`#F8FAFC`).
  - Interactive Floating Particle Canvas with connecting cyber web lines.
  - Glassmorphic translucent cards (`backdrop-filter: blur(16px)`), neon glows, and gradient border animations.
  - Interactive 3D tilt response and hover effects on project cards.
- **Frontend (React 19 + Vite + Framer Motion)**:
  - **First-load Preloader**: Futuristic animated loading sequence with simulated system initialization and progress bar.
  - **Navbar**: Glassmorphism navbar with smooth scroll spy, active section underline animations, and a mobile drawer menu.
  - **Hero Section**: Dynamic typing animation cycling through roles, dual glowing CTA buttons, and Mohan's stylized developer portrait framed by an animated gradient border.
  - **About Section**: Glass cards highlighting academic foundation (M.Com from Dr. B.R. Ambedkar University), career objectives, multilingual skills (Telugu, English, Hindi), and AAROHAN fellowship milestones.
  - **Skills Section**: Categorized animated skill bars and comprehensive badge shelf covering React, Node, Express, MongoDB, Python, SQL, Pandas, NumPy, Git, and ML basics.
  - **Projects Section**: 3D tilt cards with image previews, tech stacks, and direct links to GitHub repositories & live demos (Parking Slot Booking System, Aarogya Drishti, EcoWear Marketplace, Civic Pulse).
  - **Education & Experience**: Vertical glowing timeline illustrating hackathon honors, fellowship engagements, and academic degrees.
  - **Resume Section**: Printable and downloadable ATS-optimized PDF resume button.
  - **Contact Section**: Live form with client-side & server-side validation that submits directly to MongoDB via the Express API.
  - **Footer**: Minimalist branding, social channels (GitHub, LinkedIn), and smooth scroll-to-top button.
- **Backend (Node.js + Express + MongoDB Mongoose)**:
  - `POST /api/contact`: Validates inputs (name, email, subject, message), logs client IP, and saves the message to MongoDB.
  - `GET /api/projects`: Fetches seeded project records from MongoDB (with graceful fallback to default dataset).
  - `GET /api/health`: Uptime and system status check.
  - Secured with **Helmet**, **CORS origin protection**, and **express-rate-limit** (protects `/api/contact` against spam).
  - Database seeding utility script (`npm run seed`).

---

## 📁 Repository Structure

```
PORTFOLIO-MOHAN/
├── package.json               # Root scripts
├── README.md                  # Complete documentation
│
├── server/                    # Node.js + Express Backend
│   ├── config/
│   │   └── db.js              # MongoDB Mongoose connection
│   ├── data/
│   │   └── defaultProjects.js # Default project records
│   ├── models/
│   │   ├── Contact.js         # Mongoose schema for contact messages
│   │   └── Project.js         # Mongoose schema for projects
│   ├── routes/
│   │   ├── contactRoutes.js   # POST /api/contact with rate limiting
│   │   └── projectRoutes.js   # GET /api/projects
│   ├── scripts/
│   │   └── seed.js            # MongoDB seed script
│   ├── .env.example           # Backend environment variables template
│   ├── package.json
│   └── server.js              # Express app entrypoint
│
└── client/                    # React + Vite Frontend
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Hero.jsx
    │   │   ├── About.jsx
    │   │   ├── Skills.jsx
    │   │   ├── Projects.jsx
    │   │   ├── Experience.jsx
    │   │   ├── Resume.jsx
    │   │   ├── Contact.jsx
    │   │   ├── Footer.jsx
    │   │   ├── ParticleBackground.jsx
    │   │   └── Preloader.jsx
    │   ├── data/
    │   │   └── portfolioData.js
    │   ├── App.jsx
    │   ├── index.css          # Futuristic dark theme variables & rules
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    ├── .env.example
    └── package.json
```

---

## 🚀 Local Development Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [MongoDB](https://www.mongodb.com/) (Local instance or [MongoDB Atlas](https://www.mongodb.com/atlas) connection URI)

### 1. Setup Backend Server

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory (or copy from `.env.example`):
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/mohan_portfolio?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

*(Optional) Seed the database with the initial projects:*
```bash
npm run seed
```

Start the backend:
```bash
npm run dev
# Or production mode:
npm start
```
The server will run on `http://localhost:5000`.

### 2. Setup Frontend Client

In a separate terminal:
```bash
cd client
npm install
npm run dev
```

The frontend will run on `http://localhost:5173` with automatic API proxying to `http://localhost:5000`.

---

## 🌐 Production Deployment Guide

### A. Database (MongoDB Atlas)
1. Sign in to [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a free **M0 Shared Cluster**.
3. Under **Database Access**, create a database user and note the password.
4. Under **Network Access**, add `0.0.0.0/0` (Allow access from anywhere).
5. Click **Connect** > **Drivers** > Copy the connection string.
   - Replace `<username>` and `<password>` with your database user credentials.
   - Example: `mongodb+srv://mohan:mySecretPass123@cluster0.mongodb.net/mohan_portfolio?retryWrites=true&w=majority`

---

### B. Backend Deployment (Render)
1. Push your repository to GitHub (`github.com/mohanvechangi6-max/PORTFOLIO-MOHAN`).
2. Log in to [Render](https://render.com/) and click **New +** > **Web Service**.
3. Connect your GitHub repository.
4. Set the following settings:
   - **Root Directory**: `server`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Add the following **Environment Variables**:
   - `NODE_ENV`: `production`
   - `PORT`: `5000`
   - `MONGO_URI`: *(Your MongoDB Atlas connection URI)*
   - `CLIENT_URL`: `https://mohan-vechangi-portfolio.vercel.app` *(Your Vercel URL)*
6. Click **Deploy Web Service** and copy your backend URL (e.g. `https://mohan-portfolio-api.onrender.com`).
7. Run the seed script remotely via the Render Shell tab: `node scripts/seed.js`.

---

### C. Frontend Deployment (Vercel)
1. Log in to [Vercel](https://vercel.com/) and click **Add New...** > **Project**.
2. Select your repository.
3. Configure the project:
   - **Framework Preset**: `Vite`
   - **Root Directory**: Click edit and select `client`.
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. In the `client` folder, create a `vercel.json` if you want client rewrites, or configure the environment variable:
   - `VITE_API_URL`: `https://mohan-portfolio-api.onrender.com`
5. Click **Deploy**. Your portfolio will be live worldwide with SSL.

---

## 📬 API Reference

### 1. Contact Form Submission
- **Endpoint**: `POST /api/contact`
- **Rate Limit**: Max 10 submissions per 15-minute window per IP.
- **Request Body**:
```json
{
  "name": "Priya Sharma",
  "email": "priya@example.com",
  "subject": "Full-Stack Opportunity",
  "message": "Hi Mohan, we would love to speak with you regarding a developer opening."
}
```
- **Success Response (201 Created)**:
```json
{
  "success": true,
  "message": "Thank you, Mohan has received your message! He will get back to you soon.",
  "data": {
    "id": "673f124...",
    "name": "Priya Sharma",
    "email": "priya@example.com",
    "createdAt": "2026-11-27T12:00:00.000Z"
  }
}
```

### 2. Fetch Projects
- **Endpoint**: `GET /api/projects`
- **Success Response (200 OK)**:
```json
{
  "success": true,
  "count": 4,
  "source": "database",
  "data": [
    {
      "title": "Parking Slot Booking System",
      "description": "Smart urban parking platform...",
      "technologies": ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
      "githubUrl": "https://github.com/mohanvechangi6-max/ITDA.git",
      "liveDemoUrl": "https://github.com/mohanvechangi6-max/ITDA.git",
      "image": "..."
    }
  ]
}
```

---

## 👨‍💻 Developer Profile
- **Name**: Mohan Vechangi
- **Role**: Aspiring Full-Stack Developer (MERN)
- **Location**: Visakhapatnam, Andhra Pradesh, India
- **Fellowship**: AAROHAN AI Fellowship 2026
- **Education**: M.Com, Dr. B.R. Ambedkar University (Sep 2023 – May 2025)
- **GitHub**: [github.com/mohanvechangi6-max](https://github.com/mohanvechangi6-max)
- **LinkedIn**: [linkedin.com/in/mohan-vechangi-b7270b437](https://www.linkedin.com/in/mohan-vechangi-b7270b437)

---

## 📄 License
MIT License © 2026 Mohan Vechangi.
