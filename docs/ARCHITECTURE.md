# Architecture & System Design – VoiceRx

## 1. System Overview
VoiceRx adopts a lightweight, deterministic-first architecture built with Python 3.12, FastAPI, SQLite, and a zero-dependency vanilla JS/HTML/CSS frontend. This ensures high-speed rendering, zero frontend build overhead, and maximum compatibility across browsers, clinic desktop PCs, and low-connectivity environments.

```mermaid
flowchart LR
    A[Doctor Speaks] --> B[Browser Speech API / Mic Audio]
    B --> C[FastAPI /api/transcribe & /api/format]
    C --> D{Clinical NLP Engine}
    D -->|LLM Mode| E[OpenAI / Gemini / Wispr API]
    D -->|Zero-Key Offline| F[Deterministic Clinical Rules Parser]
    E --> G[Formulary & Lexicon Matcher]
    F --> G
    G --> H[(Indian Medicine DB: drugs.json)]
    H --> I[Structured Prescription with Green/Yellow/Red Flags]
    I --> J[Editable Clinical Sheet UI]
    J -->|Doctor Approval| K[SQLite Encounters & Documents DB]
    K --> L[PDF Renderer & Print Dialog]
```

## 2. Components

### Frontend (`frontend/`)
- Pure HTML5/ES6/CSS with high-performance reactive DOM rendering.
- **`app.js`**: Core workspace controller (Top bar, Today encounters list, Dictation mic controller, Editable Sheet).
- **`vitals.js`**: Vitals validation, systolic/diastolic BP, pulse, temp, SpO2, weight formatting.
- **`rxview.js`**: Medicine table rendering with 🟢 (Matched), 🟡 (Needs Confirmation), 🔴 (Unmatched) indicators.
- **`dictguard.js`**: Web Speech API real-time microphone dictation & audio visualizer.
- **`savepdf.js`**: Instant print CSS and PDF download bridge.

### Backend (`doctor_dictation/`)
- **FastAPI Core (`doctor_dictation/api/app.py`)**: REST endpoints for auth, profile, encounters, transcription, formatting, documents, and lists.
- **Deterministic NLP & Formatter (`doctor_dictation/core/format.py`, `fallback.py`)**: Extracts patient demographics, clinical notes, and drug lists with frequency and duration patterns.
- **Formulary & Lexicon (`doctor_dictation/core/formulary.py`, `core/lexicon/drugs.json`)**: Contains 142KB+ Indian brand and generic medicines (Paracetamol, Dolo 650, Augmentin, Azithral, Pantocid, etc.).
- **Persistence (`doctor_dictation/db/`)**: SQLite database storing clinics, doctors, patients, encounters, documents, and audit logs.
- **PDF Engine (`doctor_dictation/pdf/`)**: Clean clinical letterhead PDF renderer with QR verification code.

## 3. Deployment Architecture
- Packaged with **`uv`** for 10x faster deterministic dependency resolution and lightweight execution.
- Docker container exposed on port `8000` via single `docker-compose up` command with zero mandatory secrets.
