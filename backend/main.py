"""
FastAPI application for AI Micro-Garden Planner.
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from agent.models import PlanRequest, PlanResponse
from agent.graph import create_garden_plan
from llm_client import test_groq_connection, get_client
from settings import get_cors_origins, ENV, API_HOST, API_PORT
import uvicorn

app = FastAPI(
    title="AI Micro-Garden Planner API",
    description="Backend API for AI-powered micro-garden planning",
    version="1.0.0",
)

# CORS middleware - allow GitHub Pages domain in production
cors_origins = get_cors_origins()

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
    expose_headers=["Content-Type"],
)


@app.get("/")
async def root():
    """Root endpoint."""
    return {
        "message": "AI Micro-Garden Planner API",
        "status": "running",
        "environment": ENV,
        "version": "1.0.0",
    }


@app.get("/health")
async def health():
    """Health check endpoint."""
    return {"status": "healthy", "environment": ENV}


@app.get("/api/test-llm")
async def test_llm():
    """
    Test endpoint to verify Groq LLM connection.
    
    Returns:
        Test result with LLM response
    """
    try:
        result = await test_groq_connection()
        return {
            "status": "success",
            "response": result,
            "model": get_client().model,
        }
    except Exception as e:
        return {
            "status": "error",
            "message": str(e),
            "hint": "Make sure GROQ_API_KEY is set correctly",
        }


@app.post("/api/plan", response_model=PlanResponse)
async def create_plan(request: PlanRequest):
    """
    Main endpoint to create a garden plan using the AI agent.
    
    Request body:
        - balcony_size: {length, width} in meters
        - orientation: north|south|east|west|northeast|northwest|southeast|southwest
        - sunlight: full|partial|shade
        - plants: array of plant names
    
    Returns:
        Complete garden plan with layout, care calendar, and recommendations
    """
    try:
        result = await create_garden_plan(request)
        return result
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to generate plan: {str(e)}",
        )


if __name__ == "__main__":
    uvicorn.run(
        app,
        host=API_HOST,
        port=API_PORT,
        log_level="info" if ENV == "prod" else "debug",
    )
