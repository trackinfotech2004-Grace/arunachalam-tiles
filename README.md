# Sri Arunachala Tiles & Ceramics — Full-Stack Web App

A complete full-stack web application built with:
- **Frontend:** React 18 + Vite + Tailwind CSS + React Router + Lucide Icons
- **Backend:** Node.js + Express + CORS + Dotenv
- **Database:** Supabase (PostgreSQL)

## Project Structure
```
sri-arunachala-fullstack/
├── supabase/
│   └── schema.sql           # Run this in Supabase SQL Editor to create tables & seed data
├── backend/
│   ├── package.json
│   ├── .env.example
│   ├── supabase.js          # Supabase client config
│   └── server.js            # Express REST API connected to Supabase
└── frontend/
    ├── package.json
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── .env.example
    └── src/
        ├── main.jsx
        ├── index.css
        ├── api.js           # API helper to talk to backend
        ├── App.jsx          # Router & layout shell
        ├── components/
        │   ├── Logo.jsx     # Exact Sri Arunachala SVG logo
        │   ├── Navbar.jsx   # Responsive navigation bar
        │   ├── Footer.jsx   # Contact strip, links & footer
        │   └── FloatingActions.jsx # Floating WhatsApp & Call buttons
        └── pages/
            ├── Home.jsx
            ├── Products.jsx
            ├── ProductDetail.jsx
            ├── Gallery.jsx
            ├── About.jsx
            ├── Services.jsx
            ├── Contact.jsx
            ├── Quote.jsx
            ├── Calculator.jsx
            └── AdminPanel.jsx # Full CRUD Admin Panel synced with Supabase
```

## Setup Instructions

### 1. Set Up Supabase Database
1. Go to [supabase.com](https://supabase.com) and create a new project.
2. Open the **SQL Editor** in your Supabase dashboard.
3. Copy and paste the contents of `supabase/schema.sql` and click **Run**.
4. Go to **Project Settings -> API** and copy your **Project URL** and **anon / service_role key**.

### 2. Set Up & Run Backend (Node.js + Express)
```bash
cd backend
npm install
cp .env.example .env
```
Edit `backend/.env` and add your Supabase credentials:
```
PORT=5000
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_KEY=your-supabase-service-role-or-anon-key
```
Start the backend:
```bash
npm run dev
```
The API will run at `http://localhost:5000`.

### 3. Set Up & Run Frontend (React + Vite + Tailwind)
Open a new terminal:
```bash
cd frontend
npm install
cp .env.example .env
```
Edit `frontend/.env` if needed (defaults to `http://localhost:5000/api`):
```
VITE_API_URL=http://localhost:5000/api
```
Start the frontend:
```bash
npm run dev
```
Open the URL shown in the terminal (usually `http://localhost:5173`).

### 4. Brand Colors
- **Primary Royal Indigo:** `#3D1EB2`
- **Charcoal Slate:** `#3F3F44`
