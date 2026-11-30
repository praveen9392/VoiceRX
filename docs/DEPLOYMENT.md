# Deployment & Run Guide – VoiceRx

## 1. Quick Local Execution with `uv`

VoiceRx is optimized for fast, zero-dependency local execution using `uv`:

```bash
# 1. Clone repository into workspace
cd VoiceRX

# 2. Sync virtual environment with uv
uv sync

# 3. Start local development server
uv run python -m uvicorn doctor_dictation.main:app --host 127.0.0.1 --port 8000 --reload
```

Open **`http://127.0.0.1:8000`** in Google Chrome or Microsoft Edge.

---

## 2. Docker Deployment (`docker-compose`)

VoiceRx runs seamlessly in a standalone container with zero mandatory environment secrets:

```bash
# Build and start container
docker-compose up -d --build

# Verify container status
docker-compose ps

# View application logs
docker-compose logs -f
```

The application will be accessible at:
👉 **`http://localhost:8000`**

---

## 3. Environment Variables (Optional)

The application works completely offline without a `.env` file using the built-in deterministic clinical NLP rules and Web Speech API.

If cloud LLM extraction is desired, copy `.env.example` to `.env`:
```ini
LLM_PROVIDER=openai
OPENAI_API_KEY=your_key_here
PORT=8000
```
