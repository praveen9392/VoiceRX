# Deploying VoiceRx to Render (Free Tier)

This guide walks you through deploying VoiceRx to **[Render](https://render.com/)** in less than 5 minutes using the included `render.yaml` Blueprint or via the Render Web Dashboard.

---

## Method 1: 1-Click Blueprint Deploy (Recommended)

1. Log into your account at **[dashboard.render.com](https://dashboard.render.com/)**.
2. Click **New +** at the top right and select **Blueprint**.
3. Connect your GitHub account and select repository: `praveen9392/VoiceRX`.
4. Render automatically reads [`render.yaml`](../render.yaml) from the root:
   - **Service Name:** `voicerx`
   - **Environment:** `Python 3.11.9`
   - **Region:** `Singapore` (low latency for India)
   - **Plan:** `Free`
   - **Build Command:** `pip install --upgrade pip && pip install uv && uv sync`
   - **Start Command:** `uv run python -m uvicorn doctor_dictation.main:app --host 0.0.0.0 --port $PORT`
   - **Health Check:** `/api/health`
5. Click **Apply**.
6. Render builds the environment and launches your public live URL (e.g. `https://voicerx.onrender.com`).

---

## Method 2: Manual Web Service Setup

If you prefer configuring manually through the Render UI:

1. In Render Dashboard, click **New +** -> **Web Service**.
2. Select your repository: `https://github.com/praveen9392/VoiceRX`.
3. Fill in the service configuration:
   - **Name:** `voicerx`
   - **Region:** `Singapore` (or closest to your clinic)
   - **Branch:** `main`
   - **Runtime:** `Python 3`
   - **Build Command:**
     ```bash
     pip install --upgrade pip && pip install uv && uv sync
     ```
   - **Start Command:**
     ```bash
     uv run python -m uvicorn doctor_dictation.main:app --host 0.0.0.0 --port $PORT
     ```
   - **Plan:** `Free`
4. Expand **Advanced**:
   - Add Environment Variable:
     - `PYTHON_VERSION`: `3.11.9`
     - `ENVIRONMENT`: `production`
   - Health Check Path: `/api/health`
5. Click **Create Web Service**.

---

## Method 3: Docker Deployment on Render

VoiceRx also contains an optimized [`Dockerfile`](../Dockerfile):

1. In Render Dashboard, select **New +** -> **Web Service**.
2. Select your repository `praveen9392/VoiceRX`.
3. Choose **Docker** as the Runtime.
4. Render will automatically build the `Dockerfile` and expose port `8000`.
5. Click **Deploy Web Service**.

---

## Verification After Deployment

Once the build finishes:
1. Open your live Render URL: `https://<your-service-name>.onrender.com`.
2. The **VoiceRx Doctor Dashboard** will load with live patient stats.
3. Check the health status endpoint:
   ```bash
   curl https://<your-service-name>.onrender.com/api/health
   # Returns: {"status": "ok"}
   ```
4. Test voice dictation or the one-click demo presets in the **Voice Consultation Studio**.
