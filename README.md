# Super App

A personalized entertainment and productivity dashboard built with React + Vite + Tailwind CSS.

## Live Demo
https://super-app45.vercel.app

## Features
- **Registration** — Validated multi-field form
- **Category Onboarding** — 9 genre cards, minimum 3 required
- **Dashboard** — Profile · Weather · Notes · Timer · News widgets
- **Movies** — OMDB-powered rows per selected category with detail modal

## Tech Stack
- React 18 + Vite
- React Router DOM v6
- Zustand (with localStorage persistence)
- Tailwind CSS v3
- Axios
- OpenWeatherMap · NewsAPI · OMDB

---

## Quick Start

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd super-app
npm install
```

### 2. Add API Keys
```bash
cp .env.example .env
```
Edit `.env` and fill in:
- `VITE_WEATHER_KEY` — [OpenWeatherMap](https://openweathermap.org/api) (free)
- `VITE_NEWS_KEY` — [NewsAPI](https://newsapi.org) (free dev tier)
- `VITE_OMDB_KEY` — [OMDB](https://www.omdbapi.com) (free)



### 3. Run Dev Server
```bash
npm run dev
```
App runs at `http://localhost:5173`

### 4. Build for Production
```bash
npm run build
npm run preview
```

---

## Project Structure
```
src/
├── components/
│   ├── ProfileWidget.jsx   # Purple user card
│   ├── WeatherWidget.jsx   # Live weather from OpenWeatherMap
│   ├── NotesWidget.jsx     # Yellow sticky note (localStorage)
│   ├── TimerWidget.jsx     # Circular countdown timer
│   ├── NewsWidget.jsx      # Auto-rotating news (2s interval)
│   └── MovieModal.jsx      # Movie detail overlay
├── pages/
│   ├── Register.jsx        # Split-panel registration form
│   ├── Categories.jsx      # 9-card genre grid
│   ├── Dashboard.jsx       # 3-column widget grid
│   └── Movies.jsx          # Category rows + modal
├── routes/
│   └── AppRoutes.jsx       # Protected route guards
├── services/
│   └── apiServices.js      # Weather / News / OMDB clients
└── store/
    └── useStore.js         # Zustand store (user, categories, notes)
```

## Notes on NewsAPI
NewsAPI free tier only works from `localhost` in dev — it blocks browser requests in production.
The Vite proxy in `vite.config.js` handles this for dev. For production, you need a backend proxy or switch to [World News API](https://worldnewsapi.com) which supports CORS.
