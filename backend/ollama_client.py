import httpx
from typing import Optional, List, Dict, Any
import json

OLLAMA_BASE_URL = "http://localhost:11434/api"


async def call_ollama(
    prompt: str,
    model: str = "mistral",
    system: Optional[str] = None,
    temperature: float = 0.7,
) -> str:
    """
    Call Ollama API to generate a response
    
    Args:
        prompt: User prompt
        model: Model name (default: mistral)
        system: Optional system prompt
        temperature: Sampling temperature
        
    Returns:
        Generated response text
    """
    url = f"{OLLAMA_BASE_URL}/generate"
    
    payload = {
        "model": model,
        "prompt": prompt,
        "stream": False,
        "options": {
            "temperature": temperature,
        }
    }
    
    if system:
        payload["system"] = system
    
    async with httpx.AsyncClient(timeout=120.0) as client:
        try:
            response = await client.post(url, json=payload)
            response.raise_for_status()
            data = response.json()
            return data.get("response", "")
        except httpx.HTTPError as e:
            raise Exception(f"Ollama API error: {str(e)}")


async def test_ollama_connection() -> str:
    """Test function to verify Ollama is running"""
    prompt = "Say 'Ollama is working!' in one sentence."
    return await call_ollama(prompt, temperature=0.1)


async def generate_structured_response(
    prompt: str,
    output_format: str,
    model: str = "mistral",
) -> Dict[str, Any]:
    """
    Generate a structured JSON response from Ollama
    
    Args:
        prompt: User prompt
        output_format: Description of desired JSON format
        model: Model name
        
    Returns:
        Parsed JSON response
    """
    system_prompt = f"""You are a helpful assistant that responds in valid JSON format.
The output format should be: {output_format}

Respond ONLY with valid JSON, no additional text or markdown formatting."""
    
    full_prompt = f"{prompt}\n\nRespond in JSON format as specified."
    
    response = await call_ollama(full_prompt, model=model, system=system_prompt)
    
    # Try to extract JSON from response
    try:
        # Remove markdown code blocks if present
        if "```json" in response:
            response = response.split("```json")[1].split("```")[0].strip()
        elif "```" in response:
            response = response.split("```")[1].split("```")[0].strip()
        
        return json.loads(response)
    except json.JSONDecodeError:
        # Fallback: return raw response wrapped in a dict
        return {"raw_response": response}

