# How to Run the AI Micro-Garden Planner

## Quick Start Guide

You need to run **3 services** in separate terminals:

1. **Ollama** (AI/LLM service)
2. **Backend** (FastAPI server)
3. **Frontend** (Astro web app)

---

## Step-by-Step Instructions

### Terminal 1: Start Ollama

```bash
# Start Ollama service (runs in background)
ollama serve
```

**Note**: If you haven't pulled the Mistral model yet, open a new terminal and run:
```bash
ollama pull mistral
```

### Terminal 2: Start Backend Server

```bash
# Navigate to backend directory
cd /Users/tashak/Sites/microgarden-agent/backend

# Activate virtual environment (venv is in parent directory)
source ../venv/bin/activate

# Start the FastAPI server
uvicorn main:app --reload --port 8000
```

You should see:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete.
```

**Test the backend**: Open http://localhost:8000/api/test-llm in your browser or run:
```bash
curl http://localhost:8000/api/test-llm
```

### Terminal 3: Start Frontend Server

```bash
# Navigate to frontend directory
cd /Users/tashak/Sites/microgarden-agent/frontend

# Install dependencies (first time only)
npm install

# Start the development server
npm run dev
```

You should see:
```
  astro  v4.x.x ready in XXX ms

  ➜  Local:   http://localhost:4321/
```

---

## Access the Application

Open your browser and go to:
**http://localhost:4321**

You should see the Welcome page of the AI Micro-Garden Planner!

---

## Troubleshooting

### Backend won't start
- Make sure the virtual environment is activated (you'll see `(venv)` in your prompt)
- Check if port 8000 is already in use: `lsof -i :8000`
- Verify all dependencies are installed: `pip install -r requirements.txt`

### Frontend won't start
- Make sure Node.js is installed: `node --version`
- Install dependencies: `cd frontend && npm install`
- Check if port 4321 is already in use

### Ollama connection errors
- Make sure Ollama is running: `ollama serve`
- Check if Mistral model is installed: `ollama list`
- Test Ollama directly: `ollama run mistral "Hello"`

### CORS errors
- Make sure the backend is running on port 8000
- Check the frontend is calling `http://localhost:8000/api/plan`

---

## Stopping the Services

- **Ollama**: Press `Ctrl+C` in Terminal 1
- **Backend**: Press `Ctrl+C` in Terminal 2
- **Frontend**: Press `Ctrl+C` in Terminal 3

---

## Production Build

### Build Frontend
```bash
cd frontend
npm run build
# Output will be in frontend/dist/
```

### Run Backend (Production)
```bash
cd backend
source ../venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000
```

