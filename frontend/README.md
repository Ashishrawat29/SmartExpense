# SmartExpense — Frontend

React 18 + Vite frontend for the SmartExpense AI expense tracker.

## Prerequisites

- Node.js v16+
- A Firebase project (see Firebase Setup below)

## Firebase Setup

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Create a new project named **SmartExpense**
3. Enable **Authentication → Email/Password**
4. Create a **Firestore Database** (start in test mode)
5. Go to **Project Settings → Your apps → Web app** and copy the config
6. Paste it into `src/services/firebase.js`

## Install Dependencies

```bash
npm install
```

## Environment Variables

Create a `.env` file in this directory (already included):

```env
VITE_API_URL=http://localhost:8000
```

Change `VITE_API_URL` to your deployed backend URL when deploying to production.

## Run Development Server

```bash
npm run dev
```

App opens at **http://localhost:5173**

## Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder.

## Preview Production Build Locally

```bash
npm run preview
```

## Run Tests

```bash
npm test
```

## Deploy to Vercel

```bash
# Install Vercel CLI (once)
npm install -g vercel

# Deploy
vercel deploy --prod
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Top navigation bar
│   ├── ExpenseForm.jsx     # Add expense form
│   ├── ExpenseList.jsx     # List + delete expenses
│   ├── Charts.jsx          # Pie, Line, Bar charts
│   └── PredictionCard.jsx  # AI prediction results
├── pages/
│   ├── Login.jsx           # Login / Sign up
│   ├── Dashboard.jsx       # Main dashboard
│   └── Analytics.jsx       # Charts & stats page
├── services/
│   ├── firebase.js         # Firebase config + exports
│   └── api.js              # Backend API calls (axios)
├── App.jsx                 # Root component + routing
├── App.css                 # Global styles
└── main.jsx                # Entry point
```

## Tech Stack

| Package | Purpose |
|---|---|
| React 18 | UI framework |
| Vite | Build tool & dev server |
| React Router v6 | Client-side routing |
| Firebase SDK | Auth + Firestore database |
| Axios | HTTP requests to backend |
| Chart.js + react-chartjs-2 | Interactive charts |
