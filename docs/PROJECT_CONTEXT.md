# Project Context – Scaler Hackathon: Build for Bharat (Round 1)

## 1. Hackathon Context
- **Hackathon:** Scaler Hackathon – Build for Bharat
- **Round:** Round 1 (3 Activities: Idea, Prompt, Impact)
- **Contribution:** 25 Points evaluation via AI check
- **Product Name:** VoiceRx – AI-Powered Voice-First Prescription Automation System

## 2. Problem Statement
In India, doctors still write prescriptions using pen and paper after examining patients:
- Valuable consultation time is lost handwriting notes and Rx lines.
- Illegible handwriting leads to dispensing errors by pharmacists and patient confusion.
- Medicine names, strengths, and dosages are frequently misinterpreted.
- Maintaining digital health records (ABDM compliance) is cumbersome and fragmented.
- Repetitive prescription writing increases clinical administrative burnout.

## 3. The VoiceRx Solution
VoiceRx is an AI-powered, voice-first clinical prescription assistant:
1. **Captures Voice:** Captures doctor dictation naturally using Web Speech API / Wispr Flow.
2. **Clinical Entity Extraction:** Extracts patient demographics, vitals, symptoms, diagnosis, and medicine details (brand/generic, strength, dosage, frequency, duration, instructions).
3. **Indian Drug Database Verification:** Cross-checks extracted medicines against an Indian Pharmacopeia catalog with clear status indicators:
   - 🟢 **GREEN:** Matched in database with verified strength/form.
   - 🟡 **YELLOW:** Manual confirmation required (ambiguous strength or multiple variants).
   - 🔴 **RED:** Unmatched / unknown medicine requiring explicit doctor review.
4. **Editable Prescription Table:** Doctors can edit, modify, add, or delete any item in-place.
5. **Doctor Sign-Off & Generation:** Doctor approves the prescription, locking it and producing a professional printable PDF with QR code and hospital letterhead.
6. **Zero-Key Offline Fallback:** Operates reliably offline/locally without requiring API keys for evaluation.

## 4. Key User Personas
- **Dr. Ramesh Sharma (General Physician, Delhi Clinic):** Examines 60+ patients daily; needs to complete prescriptions in under 60 seconds without typing.
- **Sunita Devi (Patient):** Needs clear, legible dosage schedules in Hindi/English with exact timings (1-0-1 after food).
- **Apollo / Jan Aushadhi Pharmacist:** Needs unambiguously typed drug names and strengths to prevent dispensing errors.

## 5. Scope & Hackathon Deliverables
- **Deliverable 1:** Clean GitHub repository with Docker setup (`docker-compose.yml`), `uv` package management, zero mandatory secrets.
- **Deliverable 2:** 3-Minute Demo Video script and walkthrough covering all 18 core verification tests.
- **Deliverable 3:** Pitch Deck PDF communicating clinical impact, unit economics, Wispr Flow integration, scalability, and risks.
- **Deliverable 4 (Optional):** Runnable local web app exposed on port 8000.
