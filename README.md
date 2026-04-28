# Chess Performance Analytics System

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Python Version](https://img.shields.io/badge/Python-3.10+-blue.svg)](https://www.python.org/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-neeleshgadi/chess--performance--analytics--system-lightgrey.svg)](https://github.com/neeleshgadi/chess-performance-analytics-system)

A full-stack chess analysis platform that fetches games from Chess.com, analyzes every move using the Stockfish engine, classifies moves with WDL-based EP-band logic, and presents interactive performance dashboards in a React frontend. This repository also includes deliverables for the **Automated Chess Game Analysis Seminar**, including an ML-powered analysis module and a comprehensive seminar report generator.

---

## Table of Contents
- [Overview](#overview)
- [Key Features](#key-features)
  - [Full-Stack Application Features](#full-stack-application-features)
  - [Seminar Features](#seminar-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Full-Stack Application Setup](#full-stack-application-setup)
  - [Seminar Report Generation Setup](#seminar-report-generation-setup)
- [Usage](#usage)
  - [Running the Full-Stack App](#running-the-full-stack-app)
  - [Generating the Seminar Report](#generating-the-seminar-report)
- [Seminar Report Details](#seminar-report-details)
- [API Overview](#api-overview)
- [Testing](#testing)
- [Contributing](#contributing)
- [License](#license)
- [Links](#links)
- [Acknowledgments](#acknowledgments)

---

## Overview
This project is a modular chess analysis ecosystem with two core components:
1. **Production Full-Stack App**: A Node.js/React platform for batch chess game analysis, player profiling, and interactive dashboards.
2. **Seminar Module**: A Python-based pipeline for automated game analysis using Stockfish 16 and machine learning, including a script to generate a formatted seminar report compliant with academic standards.

---

## Key Features

### Full-Stack Application Features
- **Stockfish Engine Integration** — UCI-based persistent engine process with dynamic multi-threading `Threads = os.cpus() - 1`
- **Move Classification** — BRILLIANT / GREAT / EXCELLENT / GOOD / INACCURACY / MISTAKE / BLUNDER / BOOK / MISS using centipawn loss EP-bands
- **Accuracy Scoring** — Exponential decay formula per game and per player
- **Player DNA Profiling** — Playstyle fingerprint based on move distribution patterns
- **Batch Analysis Queue** — Bull + Redis job queue with real-time WebSocket progress events per game
- **Interactive Dashboard** — Accuracy trends, move distribution charts, opening heatmaps, evaluation graphs
- **Opening Explorer** — Lichess opening book integration
- **Live Stockfish** — In-browser Stockfish.js for instant position evaluation
- **Property-Based Testing** — fast-check PBT suite covering move classification, accuracy scoring, and stats aggregation

### Seminar Features
- **ML-Powered Analysis** — Random Forest models for game phase classification (89% accuracy) and player intent prediction (72% accuracy)
- **Automated Report Generation** — Script to generate compliant seminar reports in Markdown and DOCX formats
- **Comprehensive Report Content** — 6 chapters including introduction, literature review with references, results, conclusion, and references
- **Formatting Compliance** — Reports follow academic standards (A4 size, Times New Roman, 1.5 line spacing, justified text, numbered chapters/figures)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, Recharts, Chart.js |
| Backend | Node.js 18+, Express, TypeScript |
| Chess Engine | Stockfish 16 (Native Binary + UCI Integration) |
| Queue | Bull + Redis |
| Database | PostgreSQL + Prisma ORM |
| Real-time | WebSocket (ws) |
| Testing | Vitest, fast-check (property-based testing) |
| Monorepo | npm workspaces |
| Seminar Module | Python 3.10+, python-docx, scikit-learn, pandas, NumPy, python-chess |

---

## Project Structure
```bash
chess-performance-analytics/
├── apps/
│   ├── backend/                  # Node.js + Express API server
│   │   ├── src/
│   │   │   ├── services/
│   │   │   │   ├── stockfish-engine.ts     # UCI engine management
│   │   │   │   ├── chess-intelligence.ts   # Consolidated chess logic
│   │   │   │   ├── analysis-worker.ts      # Bull queue processor
│   │   │   │   ├── pgn-parser.ts           # PGN parsing
│   │   │   │   ├── stats-aggregator.ts     # Player stats
│   │   │   │   └── chesscom-api.ts         # Chess.com API client
│   │   │   ├── routes/                     # REST API routes
│   │   │   ├── middleware/                 # Validation, logging
│   │   │   └── server.ts                   # Express + WebSocket server
│   │   └── prisma/                         # Schema + migrations
│   └── frontend/                 # React + Vite SPA
│       └── src/
│           ├── components/       # UI components + charts
│           ├── pages/            # Dashboard, GameAnalysis, Statistics
│           └── hooks/            # Data fetching hooks
├── packages/
│   └── shared-types/             # Shared TypeScript types
├── generate_report.py            # Seminar report generation script (Python)
├── Chess_Analysis_Seminar_Report.md  # Full seminar report (Markdown)
├── Chess_Analysis_Seminar_Report.docx # Generated seminar report (Word)
├── docker-compose.dev.yml        # PostgreSQL + Redis for local dev
└── README.md                     # This file
```

---

## Getting Started

### Prerequisites
- Node.js >= 18
- npm >= 9
- Python >= 3.10
- Docker (for PostgreSQL + Redis)
- Stockfish binary — download from [stockfishchess.org](https://stockfishchess.org/download/) and place at `apps/backend/stockfish.exe` (Windows) or update path in config

### Full-Stack Application Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/neeleshgadi/chess-performance-analytics-system.git
   cd chess-performance-analytics-system
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start PostgreSQL and Redis:
   ```bash
   npm run docker:dev
   ```
4. Configure environment:
   ```bash
   cp apps/backend/.env.example apps/backend/.env
   # Edit .env with your DATABASE_URL and REDIS_URL
   ```
5. Set up the database:
   ```bash
   npm run db:migrate --workspace=@chess-analytics/backend
   npm run db:seed --workspace=@chess-analytics/backend
   ```

### Seminar Report Generation Setup
1. Install Python dependencies:
   ```bash
   pip install python-docx scikit-learn pandas numpy python-chess
   ```
2. Verify Stockfish is accessible (for ML module training if needed)

---

## Usage

### Running the Full-Stack App
Start development servers:
```bash
npm run dev
```
- Backend API: http://localhost:3000
- Frontend: http://localhost:5173

### Generating the Seminar Report
Run the Python script to generate the formatted seminar report:
```bash
python generate_report.py
```
This will generate `Chess_Analysis_Seminar_Report.docx` in the project root. The Markdown version is already available as `Chess_Analysis_Seminar_Report.md`.

---

## Seminar Report Details
The seminar report `Chess_Analysis_Seminar_Report.md` is a comprehensive 25+ page document compliant with academic standards, including:
- 6 Chapters: Introduction, Literature Review, Conceptual Study, Results, Conclusion, References
- In-text citations and a reference table with 17+ sources
- Numbered chapters (Chapter-1, Chapter-2...) and figures (1.1, 2.1...)
- Formatting: A4 size, 1" margins (1.25" left), Times New Roman, 14pt headings, 12pt body, 1.5 line spacing, justified text
- Placeholder sections for GitHub/LinkedIn links (replace with your actual URLs)

To convert the Markdown report to PDF, use tools like Pandoc:
```bash
pandoc Chess_Analysis_Seminar_Report.md -o Chess_Analysis_Seminar_Report.pdf
```

---

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users/:username` | Fetch player profile |
| POST | `/api/games/analyze` | Submit games for analysis |
| GET | `/api/games/:id` | Get game with move analysis |
| GET | `/api/stats/:username` | Get player statistics |
| GET | `/api/stats/:username/dna` | Get player DNA profile |
| GET | `/health` | Health check |

---

## Testing

### Full-Stack App Testing
```bash
# Run all tests
npm run test

# Backend only
npm run test:backend

# Frontend only
npm run test:frontend

# With coverage
npm run test:coverage --workspace=@chess-analytics/backend
```
The test suite includes:
- Unit tests for move classification, PGN parsing, accuracy scoring
- Property-based tests (fast-check) for EP-band invariants and accuracy bounds
- Integration tests for the analysis pipeline and queue processing
- Bug condition exploration tests confirming architectural fixes

### Seminar Module Testing
```bash
# Run Python script to verify report generation
python generate_report.py
```

---

## Contributing
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## License
MIT License — see [LICENSE](LICENSE) for details.

---

## Links
- **GitHub Repository**: [neeleshgadi/chess-performance-analytics-system](https://github.com/neeleshgadi/chess-performance-analytics-system)
- **Seminar Report (Markdown)**: [Chess_Analysis_Seminar_Report.md](Chess_Analysis_Seminar_Report.md)
- **LinkedIn Profile**: [linkedin.com/in/neeleshgadi](https://www.linkedin.com/in/neeleshgadi)
- **Chess.com Profile**: (Add your Chess.com profile link here)

---

## Acknowledgments
- Stockfish team for the open-source chess engine
- python-chess library maintainers
- scikit-learn team for ML tools
- Neelesh Gadi (Author)

---

## Architecture Notes

### Chess Intelligence Module
All chess analysis logic is consolidated in `chess-intelligence.ts` — a single re-export facade covering move classification, accuracy scoring, stats calculation, and player DNA. This replaces the previous fragmented three-file structure.

### Stockfish Engine
The engine runs as a persistent child process reused across all games:
- Threads set to `Math.max(1, os.cpus().length - 1)` at startup
- `ucinewgame` sent before each game to reset hash tables
- Graceful termination on `SIGINT`, `SIGTERM`, and `uncaughtException`

### Real-Time Progress
The analysis worker emits a `GAME_ANALYZED` WebSocket event after each game completes in a batch, enabling live progress bar updates on the frontend.
