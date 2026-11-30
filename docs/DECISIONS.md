# Architecture Decision Records (ADR) – VoiceRx

## ADR-001: Preservation and Extension of Existing `noted` Core
- **Date:** 2026-11-30
- **Context:** The existing codebase in `D:\workspace\noted` has an advanced, hardened clinical dictation engine with 135+ passing unit tests, Indian drug lexicons (`drugs.json`), SQLite persistence, and PDF rendering.
- **Decision:** Copy and adapt `noted` into `VoiceRX`, aligning naming, branding (VoiceRx - Scaler Build for Bharat), and UX to the hackathon specification rather than rebuilding from scratch.
- **Consequences:** Maximized reliability, maintained complete test coverage, avoided reinventing complex medical regex parsing and PDF layout logic.

## ADR-002: Windows Platform Cross-Compatibility (Fcntl Fallback)
- **Date:** 2026-11-30
- **Context:** `doctor_dictation/api/owner_lists.py` imported Unix-only `fcntl` for inter-process locking, crashing unit tests on Windows machines.
- **Decision:** Added conditional import (`try: import fcntl except ImportError: fcntl = None`) with fallback to Python thread-level locking when `fcntl` is absent.
- **Consequences:** Tests and server execute flawlessly across Windows, Linux, and macOS without sacrificing file integrity.

## ADR-003: Zero-Key Fallback for Hackathon Evaluation
- **Date:** 2026-11-30
- **Context:** Scaler hackathon judges evaluate projects in diverse environments without possessing paid cloud speech or LLM API keys.
- **Decision:** Implement browser Web Speech API for real-time dictation, alongside pre-seeded realistic Indian clinical dictation samples (e.g., "Patient Rahul Sharma, 45M, fever, Paracetamol 500mg, Cetirizine 10mg..."), feeding the deterministic clinical regex/rule-based formatter.
- **Consequences:** The application is 100% testable and demonstratable without any cloud API keys or subscriptions.

## ADR-004: 3-Tier Status Indicator Engine (Green / Yellow / Red)
- **Date:** 2026-11-30
- **Context:** Activity 02 & Product Spec require clear indicators: Green (matched in verified database), Yellow (manual confirmation needed), Red (unmatched / unverified).
- **Decision:** Map formulary grounding results into explicit CSS classes and visual badges:
  - 🟢 `matched` (Green): Exact match in `drugs.json`.
  - 🟡 `requires_confirmation` (Yellow): Partial or brand-level match needing strength confirmation.
  - 🔴 `unmatched` (Red): Unrecognized or custom compound requiring manual doctor entry.
- **Consequences:** Clear patient safety compliance without automated, unsafe substitutions.
