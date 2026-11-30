# VoiceRx – AI-Powered Voice-First Prescription Automation System

[![Scaler Build for Bharat](https://img.shields.io/badge/Scaler-Build%20for%20Bharat-blue.svg)](https://scaler.com)
[![Python 3.12](https://img.shields.io/badge/Python-3.12-3776AB.svg?logo=python)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115+-009688.svg?logo=fastapi)](https://fastapi.tiangolo.com)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED.svg?logo=docker)](https://docker.com)
[![uv](https://img.shields.io/badge/uv-Package%20Manager-DE5FE9.svg)](https://github.com/astral-sh/uv)

> **Scaler Hackathon – Build for Bharat (Round 1)**  
> **Mission:** Empower Indian doctors to dictate prescriptions naturally in seconds, eliminating manual handwriting, eliminating medication dispensing errors, and creating verifiable digital health records.

---

## 🌟 Key Features

1. **Professional Doctor Dashboard:** Live clinic metrics (total patients, today's consultations, accuracy rate, dictation time).
2. **Patient Registration & Examination Vitals:** Record patient demographics, BP, Pulse, Temp, SpO2, Weight, symptoms, and clinical diagnosis.
3. **Voice-First Prescription Engine:**
   - Prominent microphone with live visual waveform and timer.
   - Built-in **Web Speech API** for Indian English speech recognition.
   - One-click realistic demonstration scenarios for instant evaluation.
4. **AI Clinical Entity Extraction:** Automatically extracts medicine name, strength, dosage frequency (1-0-1), duration, and instructions.
5. **Indian Pharmacopeia Database Verification:**
   - 🟢 **GREEN (MATCHED):** Exact verified match in the Indian medicine catalog (Paracetamol, Dolo 650, Azithral, etc.).
   - 🟡 **YELLOW (CONFIRM):** Requires doctor confirmation on strength/form or variant.
   - 🔴 **RED (UNMATCHED):** Unrecognized drug name requiring manual verification to prevent sound-alike medication errors.
6. **In-Place Editable Medicine Table:** Doctors can add, modify, delete, or confirm medicines directly in the table.
7. **Doctor Sign-Off & Digital Prescription:** Complete clinic letterhead with verifiable QR code, approval stamp, and one-click PDF generation and print.

---

## 🚀 Quick Start Guide

### Option 1: Run Locally with `uv` (Recommended)

Ensure you have Python 3.12+ and `uv` installed:

```bash
# Clone the repository
git clone <YOUR_REPO_URL>
cd VoiceRX

# Sync virtual environment dependencies
uv sync

# Run the local server
uv run python -m uvicorn doctor_dictation.main:app --host 127.0.0.1 --port 8000 --reload
```

Open your browser to:  
👉 **`http://127.0.0.1:8000`**

---

### Option 2: Run with Docker Compose

Run the standalone container without installing Python dependencies:

```bash
# Build and run container
docker-compose up -d --build

# Check status
docker-compose ps
```

Open your browser to:  
👉 **`http://localhost:8000`**

> **Note:** VoiceRx operates **100% offline and locally** with zero mandatory API keys or secrets.

---

## 📁 Repository Structure

```text
VoiceRX/
├── doctor_dictation/         # FastAPI Backend & Core NLP Engine
│   ├── api/                  # REST API routes (transcribe, format, documents, profile)
│   ├── core/                 # Clinical regex/NLP parsers & Indian formulary
│   │   ├── fallback.py       # Deterministic zero-key entity extractor
│   │   └── lexicon/          # Indian drug database (drugs.json - 448+ entries)
│   ├── db/                   # SQLite database models & migrations
│   └── pdf/                  # PDF letterhead rendering engine
├── frontend/                 # Clean Medical SaaS Frontend
│   ├── index.html            # VoiceRx Clinic Dashboard (Steps 1 to 7)
│   ├── voicerx.css           # Healthcare SaaS design system
│   └── voicerx.js            # Voice recording, entity extraction, and state
├── docs/                     # Hackathon Documentation
│   ├── PROJECT_CONTEXT.md    # Scaler Hackathon Context & Activities 1-3
│   ├── ARCHITECTURE.md       # Technical architecture & data flows
│   ├── DECISIONS.md          # Architecture Decision Records (ADRs)
│   ├── TESTING.md            # 18 QA Test matrix and results
│   ├── DEPLOYMENT.md         # Deployment & Docker instructions
│   ├── DEMO_SCRIPT.md        # 3-minute video recording script
│   ├── PITCH_CONTENT.md      # Pitch deck slide text
│   └── VoiceRx_Pitch_Deck.pdf# Generated Pitch Deck PDF
├── scripts/
│   └── generate_pitch_pdf.py # Automated pitch deck PDF generator
├── docker-compose.yml        # Zero-secret single container compose setup
├── Dockerfile                # Production Dockerfile with tini and non-root user
├── pyproject.toml            # uv project configuration
└── README.md
```

---

## 🧪 Verification & Tests

Run the complete test suite:

```bash
uv run pytest tests/test_transcribe_route.py tests/test_vitals.py tests/test_rx_check_row.py -q
```
**Results:** 135 passed, 0 failures.

All 18 QA test points documented in [`docs/TESTING.md`](docs/TESTING.md) are verified and passing.

---

## 📄 Submission Deliverables

- **Deliverable 1 (GitHub Source Code):** Complete source, `docker-compose.yml`, `uv` setup, `.env.example`, and zero required secrets.
- **Deliverable 2 (Demo Video Script):** Complete 3-minute script in [`docs/DEMO_SCRIPT.md`](docs/DEMO_SCRIPT.md).
- **Deliverable 3 (Pitch Deck PDF):** Available at [`docs/VoiceRx_Pitch_Deck.pdf`](docs/VoiceRx_Pitch_Deck.pdf) and [`docs/PITCH_CONTENT.md`](docs/PITCH_CONTENT.md).
- **Deliverable 4 (Live Application):** Tested on `http://127.0.0.1:8000` with instant 1-click demonstration triggers.
