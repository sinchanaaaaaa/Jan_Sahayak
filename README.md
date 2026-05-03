# JanSahayak — Government Scheme Eligibility Checker

Hackathon demo: explore schemes (local JSON), submit a profile, and see **Eligible / Partially eligible / Not eligible** results with reasons.

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ (LTS recommended)
- npm (comes with Node)

**You do not need:** a database, cloud account, API keys, or extra software. Scheme data lives in `src/data/schemes.json`. Your last form and results are saved in the **browser** (localStorage) so refreshing `/results` still works after you have submitted once.

## Setup and run

```bash
cd "jan Sahayak"
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Project layout

- `src/data/schemes.json` — scheme definitions and `criteria` for the rules engine
- `src/utils/eligibilityEngine.js` — compares user input to each scheme
- `src/pages/Home.jsx` — Information Center (search + category filters)
- `src/pages/Eligibility.jsx` — form; submits to `/results`
- `src/pages/Results.jsx` — three sections: green / amber / red

## Note

Eligibility logic is **illustrative only**. Always confirm on official government portals before applying.
