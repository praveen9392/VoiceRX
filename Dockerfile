# VoiceRx image: Python 3.12, uv package manager, non-root user.
FROM python:3.12-slim-bookworm

ENV PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    MULTI_CLINIC=0 \
    DATA_DIR=/data \
    PORT=8000 \
    TZ=Asia/Kolkata

RUN apt-get update \
 && apt-get install -y --no-install-recommends fonts-noto-core fonts-noto-ui-core fontconfig tini tzdata curl \
 && rm -rf /var/lib/apt/lists/*

# Install uv for blazing-fast deterministic installation
RUN curl -LsSf https://astral.sh/uv/install.sh | sh
ENV PATH="/root/.local/bin:$PATH"

WORKDIR /app

# Copy dependency files
COPY pyproject.toml README.md ./
COPY doctor_dictation ./doctor_dictation
COPY frontend ./frontend

# Install dependencies with uv
RUN uv pip install --system -e .

RUN useradd --system --uid 10001 --home-dir /app app && mkdir -p /data && chown -R app:app /app /data
USER app
VOLUME /data
EXPOSE 8000

HEALTHCHECK --interval=20s --timeout=5s --start-period=10s --retries=3 \
  CMD python -c "import urllib.request as u; u.urlopen('http://127.0.0.1:8000/api/health', timeout=4)"

ENTRYPOINT ["tini", "--"]
CMD ["sh", "-c", "exec uvicorn doctor_dictation.main:app --host 0.0.0.0 --port ${PORT}"]
