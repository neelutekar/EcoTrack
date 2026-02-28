# 🌿 EcoTrack AI — Carbon Footprint Estimator

> **AMD Slingshot Hackathon** | Team: **Debuggerss**
---

## 🌍 What is EcoTrack AI?

EcoTrack AI is an AI-powered web application that calculates your personal carbon footprint based on your lifestyle — electricity usage, travel habits, diet, and cooking. It gives you a **Carbon Score out of 100**, **AI-generated personalized suggestions**, and a **12-month emission forecast** to help you understand and reduce your CO₂ impact.

> Most people don't know how much CO₂ they produce. EcoTrack AI makes that visible — and actionable.

---

## ⚠️ Important Note for Reviewers

> **The backend is currently under active development and has not been completed yet.**

The **entire frontend is complete** and fully functional using mock data — every screen, chart, and feature can be viewed and tested right now without the backend running.

Once the backend is integrated:
- Mock data in `ResultsDashboard.jsx` will automatically be replaced by live API responses
- Only the `.env` API URL needs updating
- Zero other frontend changes required

---

## ✅ What's Built So Far

### 🖥️ Frontend — Complete

**Landing Page**
- Hero section with globe emoji, title and tagline
- "Calculate My Footprint →" call-to-action button
- Stats bar showing India average (1.9T), Global average (4.7T), Time to calculate (2 min)
- Feature cards: Carbon Score, AI Suggestions, 12-Month Forecast

**Input Form (Calculate Page)**
- ⚡ Electricity — Monthly kWh usage + number of people in house
- 🚗 Travel — Car km/month, fuel type dropdown (Petrol/Diesel/Electric/None), flight hours/year
- 🍽️ Diet — 4 interactive clickable cards: Vegan, Vegetarian, Occasional Meat, Non-Vegetarian
- 🔥 Cooking — LPG cylinders per month
- "Calculate My Carbon Footprint" submit button

**Results Dashboard** *(with mock data)*
- Carbon Score gauge (0–100) with color-coded badge (Green / Yellow / Red)
- Monthly CO₂, Yearly CO₂, comparison vs India average
- Emission breakdown doughnut chart by category
- 12-month forecast line chart
- 3 AI-generated personalized suggestions
- Carbon offset tree count

**Navigation**
- Navbar with Home, Calculate, History links
- Active page highlighting
- React Router page navigation

### ⚙️ Backend — In Progress 🔧

Folder structure created at `/backend/ecotrack-backend/` with:
- `app/` — FastAPI application folder
- `run.py` — server entry point
- `requirements.txt` — Python dependencies
- `.env` + `.env.example` — environment config

**Planned backend features:**
- `POST /calculate` — receive form data, run ML model, return CO₂ values
- `POST /suggest` — call OpenAI GPT for personalized suggestions
- `POST /forecast` — return 12-month emission prediction
- `GET /history` — return user's past calculations
- SQLite database for storing user history

---

## 📁 Project Structure

```
ecotrack/
│
├── frontend/                        ✅ Complete
│   ├── public/
│   │   ├── favicon.ico
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   └── ecoApi.js
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ScoreCard.jsx
│   │   │   ├── EmissionBreakdown.jsx
│   │   │   ├── ForecastChart.jsx
│   │   │   ├── SuggestionCard.jsx
│   │   │   ├── OffsetBox.jsx
│   │   │   └── Leaderboard.jsx
│   │   ├── context/
│   │   │   └── EcoContext.jsx
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx
│   │   │   ├── InputForm.jsx
│   │   │   ├── ResultsDashboard.jsx
│   │   │   └── HistoryPage.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.js
│   ├── .env                         # Create manually (see setup steps)
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
│
└── backend/                         🔧 In Progress
    └── ecotrack-backend/
        ├── app/
        ├── run.py
        ├── requirements.txt
        └── .env.example
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React.js (Create React App) |
| **Styling** | Tailwind CSS |
| **Charts** | Chart.js + react-chartjs-2 |
| **Routing** | React Router DOM |
| **API Calls** | Axios |
| **State Management** | React Context API |
| **Backend** *(coming)* | FastAPI (Python) |
| **ML Model** *(coming)* | Scikit-learn + Pandas |
| **AI Suggestions** *(coming)* | OpenAI GPT-3.5 |
| **Database** *(coming)* | SQLite + SQLAlchemy |

---

## 🚀 Running Locally (Frontend)

### Prerequisites

Install **Node.js v18+** before anything else.

👉 Download: **https://nodejs.org** → LTS version → install it

Verify after installing (open a fresh terminal):
```bash
node --version
npm --version
```
Both should print version numbers. If not, restart your terminal and try again.

---

### Step 1 — Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/ecotrack.git
cd ecotrack
```

---

### Step 2 — Go into the Frontend Folder
```bash
cd frontend
```

---

### Step 3 — Install All Dependencies
```bash
npm install
```
> This installs React, Tailwind, Chart.js, Router, and all packages automatically.

---

### Step 4 — Create the Environment File

**Mac/Linux:**
```bash
touch .env
```
**Windows:**
```bash
echo. > .env
```

Open `.env` and add:
```
REACT_APP_API_URL=http://localhost:8000
```

> ⚠️ `.env` is not pushed to GitHub intentionally. Every person must create it manually on their own machine.

---

### Step 5 — Start the App
```bash
npm start
```

Opens automatically at **http://localhost:3000** 🎉

---

### Step 6 — Pages to Visit

| URL | What You'll See |
|---|---|
| `http://localhost:3000` | Landing page — hero, stats bar, feature cards |
| `http://localhost:3000/calculate` | Input form — electricity, travel, diet, LPG |
| `http://localhost:3000/results` | Full results dashboard with mock data ⭐ |
| `http://localhost:3000/history` | History page |

> 💡 **Go to `/results` directly** to see the complete AI dashboard — Carbon Score, Charts, AI Suggestions, Forecast — all working with mock data since the backend is not ready yet.

---

## 📊 Emission Factors Used

| Activity | Factor | Source |
|---|---|---|
| Electricity (India avg) | 0.82 kg CO₂ / kWh | Central Electricity Authority |
| Petrol car | 2.31 kg CO₂ / liter | IPCC Guidelines |
| Diesel car | 2.68 kg CO₂ / liter | IPCC Guidelines |
| Domestic flight | ~90 kg CO₂ / hour | ICAO Carbon Calculator |
| Non-vegetarian diet | ~7.2 kg CO₂ / day | Oxford University Study |
| Vegetarian diet | ~3.8 kg CO₂ / day | Oxford University Study |
| Vegan diet | ~2.9 kg CO₂ / day | Oxford University Study |
| LPG cooking | ~3.0 kg CO₂ / kg LPG | IPCC AR6 |

---

## 👥 Team Debuggerss

| Role | Responsibilities |
|---|---|
| Frontend Developer | Landing page, Input form, Results dashboard, Navbar, All components, Tailwind styling |
| Backend Developer | FastAPI project setup, API endpoints — in progress |
| AI/ML Engineer | ML regression model, OpenAI integration, emission prediction — in progress |

---

## 🔮 Future Scope

- ⚙️ Complete FastAPI backend with ML model
- 🤖 Live OpenAI GPT suggestions (not mock)
- 📜 Real user history stored in database
- 🧾 OCR bill scanner — upload electricity bill to auto-fill form
- 🏆 Leaderboard — compete for lowest carbon footprint
- 🌆 City-wise comparison — Mumbai vs Delhi vs Bangalore
- 📱 Mobile app version

---

<div align="center">

Made with 💚 by **Team Debuggerss**

**AMD Slingshot Hackathon 2026**

*"Human Imagination Built with AI"*

</div>
