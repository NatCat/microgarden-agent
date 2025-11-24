#!/bin/bash
# Start the backend server with proper environment variables

cd "$(dirname "$0")"

# Load environment variables if setup script exists
if [ -f "setup_env.sh" ]; then
    source setup_env.sh
fi

# Activate virtual environment
source ../venv/bin/activate

# Check if API key is set
if [ -z "$GROQ_API_KEY" ]; then
    echo "⚠️  WARNING: GROQ_API_KEY is not set!"
    echo "   Please run: source setup_env.sh"
    echo "   Or export GROQ_API_KEY manually"
    exit 1
fi

echo "✅ Starting backend server..."
echo "   API Key: Set"
echo "   Model: ${LLM_MODEL:-llama-3.3-70b-versatile}"
echo "   Port: 8000"
echo ""

# Start the server
uvicorn main:app --reload --port 8000

