# AI Engineer Portfolio

A complete production-level full-stack personal portfolio website for an AI/ML Engineer. Built with a modern dark glassmorphism theme, smooth animations, and a powerful FastAPI backend.

## Tech Stack
- **Frontend**: React.js, Vite, React Router, Framer Motion, Vanilla CSS
- **Backend**: FastAPI (Python), Motor (Async MongoDB), PyJWT, Passlib
- **Database**: MongoDB Atlas

## Features
- Dynamic Project Showcase
- Contact Form with MongoDB storage
- Secure Admin Dashboard with JWT Authentication
- Responsive Design for Mobile, Tablet, Desktop
- Smooth Page Transitions & Micro-interactions
- Dark Mode / Neon Glassmorphism Aesthetics

## Project Structure
```
portfolio/
├── frontend/        # React + Vite application
└── backend/         # FastAPI application
```

## Running Locally

### Backend Setup
1. `cd backend`
2. Create virtual environment: `python -m venv venv`
3. Activate it: `.\venv\Scripts\activate` (Windows)
4. Install dependencies: `pip install -r requirements.txt`
5. Create `.env` file with `MONGO_URL`, `JWT_SECRET`, and `DATABASE_NAME`.
6. Run server: `uvicorn app.main:app --reload`
   - Test at [http://localhost:8000/docs](http://localhost:8000/docs)

### Frontend Setup
1. `cd frontend`
2. Install dependencies: `npm install`
3. Create `.env` (optional) to set API url: `VITE_API_URL=http://localhost:8000/api`
4. Run dev server: `npm run dev`
   - Open [http://localhost:5173](http://localhost:5173)

## Deployment

### Frontend (Vercel)
1. Push to GitHub.
2. Import project in Vercel.
3. Set Framework Preset to `Vite`.
4. Root Directory: `frontend`.

### Backend (Render / Railway)
1. Link GitHub repository.
2. Root Directory: `backend`.
3. Build Command: `pip install -r requirements.txt`
4. Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Set Environment Variables (`MONGO_URL`, `JWT_SECRET`).
