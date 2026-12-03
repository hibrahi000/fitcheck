<!-- markdownlint-disable MD033 MD041 -->
<div align="center">

<img src="https://socialify.git.ci/Hibrahi000/fitcheck/image?description=1&font=Raleway&language=1&name=1&owner=1&stargazers=1&theme=Dark" alt="FitCheck" width="100%" />

<br /><br />

<strong>Stop guessing your size. Start knowing it.</strong><br />
<sub>AI-powered fit predictor &nbsp;·&nbsp; learns your body &nbsp;·&nbsp; reads any size chart &nbsp;·&nbsp; tells you exactly what to buy</sub>

<br /><br />

[![FitCheck](https://img.shields.io/badge/FitCheck-AI%20Powered-FF6B35?style=for-the-badge&labelColor=1a1a2e)](https://github.com/hibrahi000/fitcheck)
[![Status](https://img.shields.io/badge/Status-Active%20Development-00d4aa?style=for-the-badge&labelColor=1a1a2e)](https://github.com/hibrahi000/fitcheck)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white&labelColor=1a1a2e)](https://nodejs.org)
[![FastAPI](https://img.shields.io/badge/Python-FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white&labelColor=1a1a2e)](https://fastapi.tiangolo.com/)
[![License](https://img.shields.io/badge/License-MIT-e94560?style=for-the-badge&labelColor=1a1a2e)](LICENSE)

<br />

[Overview](#overview) &nbsp;·&nbsp; [Architecture & Data Flow](#architecture--data-flow) &nbsp;·&nbsp; [Tech Stack](#tech-stack) &nbsp;·&nbsp; [Local Setup](#local-setup) &nbsp;·&nbsp; [Project Structure](#project-structure) &nbsp;·&nbsp; [API Reference](#api-reference)

</div>

---

## Overview

**30–40% of online clothing purchases are returned**, primarily due to inconsistent sizing across brands—a Medium at Zara does not map cleanly to a Medium at H&M.

**FitCheck** is a cross-platform, AI-assisted apparel fit prediction system that combines user biometric profiles, automated size-chart ingestion (OCR + LLM vision workflows), and post-purchase calibration feedback so sizing recommendations become more accurate per brand and garment type over time.

| Capability | Summary |
| :--- | :--- |
| **Smart Fit Profile** | Users record body measurements and preferred ease once (Imperial or Metric); profiles evolve with every rated purchase. |
| **OCR + LLM Chart Ingestion** | Screenshot any retailer's size chart. A Python/FastAPI service runs Tesseract OCR with an OpenAI Vision fallback to parse unstructured tables into strict JSON. |
| **Brand Calibration Loop** | Compares user dimensions against parsed garment charts and adjusts confidence per brand and garment category using post-purchase fit feedback. |

---

## Architecture & Data Flow

FitCheck separates mobile UX, core domain persistence, and computer-vision/LLM parsing into dedicated services:

```text
┌────────────────────────────────────────────────────────────────┐
│                 MOBILE CLIENT (mobile/)                        │
│              React Native + Expo + TypeScript                  │
│   [ Profile / Measurements ]  [ Chart Scan ]  [ Fit Results ]  │
└───────────────────────────────┬────────────────────────────────┘
                                │ HTTPS / REST (JWT Bearer)
                                ▼
┌────────────────────────────────────────────────────────────────┐
│                CORE API SERVICE (api/)                         │
│            Node.js + Express + TypeScript + Zod                │
│   • Auth (JWT + bcrypt) & request schema validation            │
│   • Biometric profile, recommendation & feedback orchestration │
│   • Prisma ORM persistence & Redis caching/queue support       │
└──────────────┬────────────────────────────────┬────────────────┘
               │ Prisma ORM / TCP               │ HTTP (multipart / JSON)
               ▼                                ▼
┌──────────────────────────────┐  ┌──────────────────────────────┐
│    DATA LAYER (Docker)       │  │ OCR / LLM SERVICE            │
│  • PostgreSQL 16 (Prisma)    │  │ (ocr-service/)               │
│    Users, UserMeasurements,  │  │ Python + FastAPI             │
│    SizeCharts, Feedback,     │  │ 1. Image preprocessing       │
│    Recommendations,          │  │ 2. Tesseract OCR extraction  │
│    BrandCalibrations         │  │ 3. OpenAI Vision LLM         │
│  • Redis 7 (cache / jobs)    │  │    fallback & JSON normalize │
└──────────────────────────────┘  └──────────────────────────────┘
```

### End-to-End Data Flow

1. **Profile Calibration (`mobile/` → `api/` → `PostgreSQL`)**: The user saves body measurements and silhouette ease preferences in the React Native (Expo) client. The TypeScript/Node.js API validates payloads via Zod middleware and persists them through Prisma ORM.
2. **Size-Chart Ingestion (`mobile/` → `api/` → `ocr-service/`)**: The user uploads or scans a brand size chart. The Node.js API forwards the image to the Python/FastAPI `ocr-service`.
3. **OCR / LLM Parsing (`ocr-service/`)**: FastAPI preprocesses the chart and runs **Tesseract OCR** first for fast local text extraction; complex layouts, low-contrast tables, or ambiguous units fall back to an **OpenAI Vision LLM** workflow that normalizes measurements into a structured JSON schema (e.g., `{"S": {"chest": 36, "waist": 30}, ...}`).
4. **Fit Recommendation & Feedback Loop (`api/` → `PostgreSQL` → `mobile/`)**: The API scores the user's measurements against the normalized chart, returns a recommended size with per-dimension ease notes and confidence score, and updates per-brand calibration weights when the user submits post-purchase fit feedback.

### Relational Data Model

```text
Users
  ├── 1:M ── UserMeasurements
  │                 │
  ├── 1:M ── SizeCharts
  │                 │
  │                 └── 1:M ── SizeRecommendations ◄── FK ── UserMeasurements
  │                                   │
  │                                   └── 1:M ── PurchaseFeedback
  │
  └── 1:M ── BrandCalibrations (unique per user + brand + garment type)
```

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Mobile Client (`mobile/`)** | React Native, Expo, TypeScript |
| **Core API (`api/`)** | Node.js, Express, TypeScript, Prisma ORM, Zod, JWT, bcryptjs |
| **OCR & LLM Service (`ocr-service/`)** | Python, FastAPI, Tesseract OCR, OpenAI Vision API |
| **Data & Infrastructure** | PostgreSQL 16, Redis 7, Docker, Docker Compose, ESLint, Prettier |

---

## Local Setup

### Prerequisites

- **Node.js** `18+` & **npm**
- **Python** `3.11+` (and local Tesseract binary if running `ocr-service` outside Docker)
- **Docker** & **Docker Compose** (for PostgreSQL 16 and Redis 7)
- **Expo Go** app or iOS Simulator / Android Emulator (for the mobile client)

### 1. Clone Repository & Start Infrastructure

```bash
git clone https://github.com/hibrahi000/fitcheck.git
cd fitcheck

# Start PostgreSQL 16 (port 5432) and Redis 7 (port 6379)
docker compose up -d
```

### 2. Configure & Run the TypeScript / Node.js API (`api/`)

```bash
cd api
npm install

# Create local environment file from example and fill in values
cp .env.example .env

# Generate Prisma client and apply migrations
npx prisma migrate dev

# Start API dev server with hot reload (http://localhost:3000)
npm run dev
```

### 3. Configure & Run the Python / FastAPI OCR Service (`ocr-service/`)

```bash
cd ocr-service

# Option A: Local Python virtual environment
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

# Option B: Build and run via Docker
docker build -t fitcheck-ocr .
docker run --rm -p 8000:8000 --env-file .env fitcheck-ocr
```

### 4. Run the React Native / Expo Mobile App (`mobile/`)

```bash
cd mobile
npm install
npm start
# Or launch a specific target: npm run ios | npm run android | npm run web
```

### Environment Variables

| Variable | Service | Required | Description |
| :--- | :--- | :---: | :--- |
| `DATABASE_URL` | `api` | ✅ | PostgreSQL connection URI (`postgresql://postgres:fitcheck@localhost:5432/fitcheck`) |
| `JWT_SECRET` | `api` | ✅ | Signing secret for access tokens (use a strong random value in production) |
| `PORT` | `api` | ❌ | HTTP port for the Express server (default: `3000`) |
| `OCR_SERVICE_URL` | `api` | ❌ | Base URL for the FastAPI OCR service (default: `http://localhost:8000`) |
| `OPENAI_API_KEY` | `ocr-service` | ❌ | API key for OpenAI Vision LLM fallback when OCR confidence is low |

### Quick API Smoke Test

```bash
# Register a user
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "password": "securepass123", "name": "Test User"}'

# Log in and copy the returned JWT token
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "password": "securepass123"}'

# Fetch authenticated profile
curl http://localhost:3000/api/v1/auth/me \
  -H "Authorization: Bearer <token>"
```

---

## Project Structure

```text
fitcheck/
├── docker-compose.yml             # PostgreSQL 16 + Redis 7 local infrastructure
├── mobile/                        # Cross-Platform React Native (Expo) Client
│   ├── App.tsx
│   └── src/
│       ├── components/            # Header, Card, Button, FitScoreBadge, DimensionBar
│       ├── constants/theme.ts     # Design tokens, radii, typography
│       ├── screens/               # ScanScreen, ResultsScreen, ProfileScreen
│       ├── services/              # Dimensional ease calculation engine & presets
│       └── types/                 # BiometricProfile, GarmentPreset, FitRecommendation
├── api/                           # Node.js + Express + TypeScript + Prisma API
│   ├── prisma/                    # Prisma schema & migrations
│   └── src/
│       ├── app.ts                 # Express app factory & middleware stack
│       ├── server.ts              # Process entry point
│       ├── config/prisma.ts       # Hot-reload-safe PrismaClient singleton
│       ├── middleware/            # JWT Bearer auth & Zod validation factory
│       ├── routes/                # Auth & measurement route modules
│       └── schema/                # Zod validation schemas & inferred types
└── ocr-service/                   # Python + FastAPI OCR / LLM Microservice
    ├── Dockerfile
    ├── requirements.txt
    └── app/                       # Tesseract OCR & OpenAI Vision parsing pipeline
```

---

## API Reference

| Method | Endpoint | Auth | Status | Description |
| :--- | :--- | :---: | :---: | :--- |
| `POST` | `/api/v1/auth/register` | Public | ✅ Live | Create user account and issue JWT |
| `POST` | `/api/v1/auth/login` | Public | ✅ Live | Authenticate credentials and issue JWT |
| `GET` | `/api/v1/auth/me` | JWT | ✅ Live | Fetch current user profile (excludes `password_hash`) |
| `POST` | `/api/v1/measurements` | JWT | 🔨 In Progress | Persist user biometric measurements |
| `GET` | `/api/v1/measurements` | JWT | ⬜ Planned | Retrieve current measurements |
| `POST` | `/api/v1/size-charts` | JWT | ⬜ Planned | Upload chart image → trigger `ocr-service` pipeline |
| `GET` | `/api/v1/recommendations/:id` | JWT | ⬜ Planned | Compute size recommendation and dimensional ease |
| `POST` | `/api/v1/feedback` | JWT | ⬜ Planned | Record post-purchase fit rating for brand calibration |

---

## Security & Engineering Notes

- **Non-throwing schema validation (`safeParse` middleware factory):** `validate.middleware.ts` validates payloads at the route boundary and returns structured `400 Bad Request` field diagnostics before controller logic or DB connections run.
- **Zero-leak authentication:** `POST /login` returns uniform error messages across missing accounts and wrong passwords to prevent user enumeration, bcrypt runs with cost factor 10, JWT payloads contain only `{ userId, email }`, and `GET /me` uses explicit Prisma `select` projections so `password_hash` never leaves the database.
- **Hot-reload connection pool safety:** `config/prisma.ts` caches `PrismaClient` on `globalThis` so `ts-node-dev` reloads do not exhaust PostgreSQL connections.
- **Typed Express augmentation:** `auth.middleware.ts` augments `Express.Request` so `req.user` is strictly typed across protected routes without `as any` casts.

---

## Author

<div align="center">

**Hashmat Ibrahimi** — Senior Software Engineer (6+ years building production APIs, distributed platforms, and AI-enabled systems).

[![Portfolio](https://img.shields.io/badge/Portfolio-0F7652?style=for-the-badge&logo=safari&logoColor=white)](https://hibrahi000.github.io/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/hashmat-ibrahimi)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/hibrahi000/fitcheck)

</div>
