# Zepto Clone

Mobile-first grocery delivery app with a FastAPI backend and React single-page frontend.

## Structure

- `backend/` - FastAPI API with product and category endpoints
- `frontend/` - React + Vite mobile-first shopping UI

## Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend runs at `http://127.0.0.1:8000`.

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Features

- Home screen with location, search, delivery timer, category chips, carousel, top picks, and 10-minute delivery grid
- Category/search results with filter chips
- Product cards with discount badges and add/quantity stepper controls
- Cart drawer with live subtotal, delivery fee, platform fee, and total
- React `useState` powered cart state and hardcoded product catalog
