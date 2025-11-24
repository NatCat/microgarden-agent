"""
Application settings and configuration.
Loads from environment variables with sensible defaults.
"""
import os
from typing import Literal

# Environment
ENV: Literal["dev", "prod"] = os.getenv("ENV", "dev")

# Groq API Configuration
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
LLM_MODEL = os.getenv("LLM_MODEL", "llama-3.3-70b-versatile")  # or "mixtral-8x7b-32768"

# API Settings
GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"
LLM_TEMPERATURE = 0.4

# CORS Settings
# For GitHub Pages: https://<username>.github.io
# For local dev: http://localhost:4321
FRONTEND_ORIGIN = os.getenv(
    "FRONTEND_ORIGIN",
    "http://localhost:4321" if ENV == "dev" else "https://your-username.github.io"
)

# Server Settings
API_HOST = os.getenv("API_HOST", "0.0.0.0")
API_PORT = int(os.getenv("PORT", "8000"))  # Render uses PORT env var

# Validation
if ENV == "prod" and not GROQ_API_KEY:
    raise ValueError("GROQ_API_KEY must be set in production environment")


def get_cors_origins() -> list[str]:
    """Get allowed CORS origins based on environment."""
    if ENV == "dev":
        return ["http://localhost:4321", "http://localhost:3000", "http://127.0.0.1:4321"]
    else:
        # Production: allow GitHub Pages domain
        origins = [FRONTEND_ORIGIN]
        # Add common GitHub Pages patterns
        if "github.io" in FRONTEND_ORIGIN:
            # Also allow without /repo-name if needed
            base_url = FRONTEND_ORIGIN.rsplit("/", 1)[0] if "/" in FRONTEND_ORIGIN else FRONTEND_ORIGIN
            origins.append(base_url)
        return origins

