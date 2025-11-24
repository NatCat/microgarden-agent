# AI Micro-Garden Planner

A production-ready full-stack web application that uses AI to help users plan their micro-gardens. The app analyzes balcony size, orientation, sunlight, and plant preferences to generate optimized layouts and weekly care calendars.

## 🎯 Features

- **AI-Powered Planning**: Uses Groq LLM (Llama 3.1 70B or Mixtral) for intelligent garden planning
- **Smart Layout Optimization**: Automatically calculates optimal pot placement and sizing
- **Weekly Care Calendar**: Generates a 12-week care schedule tailored to your plants
- **Mobile-First Design**: Beautiful, responsive UI built with Astro and Tailwind CSS
- **Production Ready**: Deployed on GitHub Pages (frontend) and Render (backend)

## 🛠 Tech Stack

- **Frontend**: Astro + React + TailwindCSS
- **Backend**: FastAPI (Python 3.11)
- **AI Agent**: LangGraph with multi-step workflow
- **LLM**: Groq API (llama-3.1-70b-versatile or mixtral-8x7b)
- **Deployment**: GitHub Pages + Render

## 📁 Project Structure

```
.
├── frontend/              # Astro frontend application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── layouts/       # Astro layouts
│   │   └── pages/         # Route pages
│   └── package.json
├── backend/               # FastAPI backend application
│   ├── agent/
│   │   ├── graph.py       # LangGraph workflow
│   │   ├── models.py      # Pydantic models
│   │   └── tools.py       # Agent tools
│   ├── main.py            # FastAPI app
│   ├── llm_client.py      # Groq client
│   ├── settings.py        # Configuration
│   └── requirements.txt
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.11+
- **Groq API Key** (get one at https://console.groq.com)

### 1. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set environment variables
export GROQ_API_KEY="your-groq-api-key-here"
export ENV="dev"
export FRONTEND_ORIGIN="http://localhost:4321"

# Run the server
uvicorn main:app --reload --port 8000
```

The backend will be available at `http://localhost:8000`

**Test the backend:**
```bash
curl http://localhost:8000/api/test-llm
```

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

The frontend will be available at `http://localhost:4321`

## 🔑 Environment Variables

### Backend (.env or environment variables)

```bash
# Required
GROQ_API_KEY=your-groq-api-key-here

# Optional
ENV=dev                          # or "prod"
LLM_MODEL=llama-3.3-70b-versatile  # or "mixtral-8x7b-32768"
FRONTEND_ORIGIN=http://localhost:4321  # GitHub Pages URL in production
PORT=8000                        # Server port (Render sets this automatically)
```

### Frontend (astro.config.mjs or .env)

```bash
PUBLIC_API_URL=http://localhost:8000  # Your Render backend URL in production
```

## 📡 API Endpoints

### `POST /api/plan`

Generate a garden plan.

**Request:**
```json
{
  "balcony_size": {
    "length": 3.5,
    "width": 1.2
  },
  "orientation": "south",
  "sunlight": "full",
  "plants": ["Tomato", "Basil", "Lettuce"]
}
```

**Response:**
```json
{
  "layout": {
    "total_pots": 3,
    "pots": [...],
    "total_area_used": 2.1,
    "notes": "..."
  },
  "plants": [...],
  "pot_sizes": {...},
  "care_calendar": [...],
  "warnings": [],
  "recommendations": "..."
}
```

### `GET /api/test-llm`

Test Groq LLM connection.

### `GET /health`

Health check endpoint.

## 🚀 Deployment

### Frontend: GitHub Pages

1. **Update astro.config.mjs:**
```javascript
export default defineConfig({
  // ...
  base: '/your-repo-name/',  // Your GitHub Pages base path
});
```

2. **Build and deploy:**
```bash
cd frontend
npm run build

# Push dist/ folder to gh-pages branch or use GitHub Actions
```

3. **Set environment variable in GitHub Pages:**
   - Go to repository Settings → Pages
   - Add `PUBLIC_API_URL` with your Render backend URL

### Backend: Render

1. **Create a new Web Service on Render**

2. **Connect your GitHub repository**

3. **Configure build settings:**
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`

4. **Set environment variables in Render dashboard:**
   ```
   GROQ_API_KEY=your-groq-api-key
   ENV=prod
   FRONTEND_ORIGIN=https://your-username.github.io
   LLM_MODEL=llama-3.1-70b-versatile
   ```

5. **Deploy!** Render will automatically deploy on git push.

6. **Update CORS in settings.py:**
   - Set `FRONTEND_ORIGIN` to your GitHub Pages URL
   - Render will automatically set `PORT` environment variable

### Production Checklist

- [ ] Set `GROQ_API_KEY` in Render
- [ ] Set `ENV=prod` in Render
- [ ] Set `FRONTEND_ORIGIN` to your GitHub Pages URL
- [ ] Update `PUBLIC_API_URL` in frontend to point to Render backend
- [ ] Update `base` path in `astro.config.mjs` for GitHub Pages
- [ ] Test CORS is working (browser console should show no errors)
- [ ] Test API endpoints are accessible from frontend

## 🧪 Testing

### Test Backend Locally

```bash
# Test LLM connection
curl http://localhost:8000/api/test-llm

# Test plan generation
curl -X POST http://localhost:8000/api/plan \
  -H "Content-Type: application/json" \
  -d '{
    "balcony_size": {"length": 3, "width": 1},
    "orientation": "south",
    "sunlight": "full",
    "plants": ["Tomato", "Basil"]
  }'
```

### Test Frontend Locally

1. Start backend: `uvicorn main:app --reload`
2. Start frontend: `npm run dev`
3. Open `http://localhost:4321`
4. Complete the form and generate a plan

## 🔧 Development

### Adding New Plants

Edit `backend/agent/tools.py` and add to the `plant_db` dictionary:

```python
plant_db = {
    "your-plant": {
        "type": "vegetable",
        "size": "medium",
        "sunlight": "full",
        "spacing": 0.3
    },
    ...
}
```

### Customizing LLM Prompts

Edit the prompt strings in:
- `backend/agent/graph.py` - Node prompts
- `backend/llm_client.py` - Client configuration

### Adjusting Layout Algorithm

Modify `layout_planner()` function in `backend/agent/tools.py`

## 📝 License

MIT

## 🙏 Acknowledgments

- Groq for fast LLM inference
- LangGraph for agent orchestration
- Astro for the amazing framework
