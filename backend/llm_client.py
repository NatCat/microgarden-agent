"""
Groq LLM client for chat completions.
"""
import httpx
from typing import Optional, List, Dict, Any
import json
from settings import GROQ_API_KEY, GROQ_API_URL, LLM_MODEL, LLM_TEMPERATURE


class GroqClient:
    """Client for interacting with Groq API."""
    
    def __init__(self, api_key: str = None, model: str = None):
        self.api_key = api_key or GROQ_API_KEY
        self.model = model or LLM_MODEL
        if not self.api_key:
            raise ValueError("GROQ_API_KEY must be set")
    
    async def chat_completion(
        self,
        messages: List[Dict[str, str]],
        temperature: float = None,
        max_tokens: int = 2048,
    ) -> str:
        """
        Send a chat completion request to Groq API.
        
        Args:
            messages: List of message dicts with 'role' and 'content'
            temperature: Sampling temperature (defaults to settings value)
            max_tokens: Maximum tokens to generate
            
        Returns:
            Generated text response
        """
        url = GROQ_API_URL
        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
        }
        
        payload = {
            "model": self.model,
            "messages": messages,
            "temperature": temperature if temperature is not None else LLM_TEMPERATURE,
            "max_tokens": max_tokens,
        }
        
        async with httpx.AsyncClient(timeout=60.0) as client:
            try:
                response = await client.post(url, headers=headers, json=payload)
                response.raise_for_status()
                data = response.json()
                
                # Extract the response text
                if "choices" in data and len(data["choices"]) > 0:
                    return data["choices"][0]["message"]["content"]
                else:
                    raise ValueError("No choices in Groq API response")
                    
            except httpx.HTTPError as e:
                raise Exception(f"Groq API error: {str(e)}")
            except KeyError as e:
                raise Exception(f"Unexpected response format from Groq: {str(e)}")
    
    async def generate_text(
        self,
        prompt: str,
        system_prompt: Optional[str] = None,
        temperature: float = None,
    ) -> str:
        """
        Generate text from a prompt.
        
        Args:
            prompt: User prompt
            system_prompt: Optional system prompt
            temperature: Sampling temperature
            
        Returns:
            Generated text
        """
        messages = []
        if system_prompt:
            messages.append({"role": "system", "content": system_prompt})
        messages.append({"role": "user", "content": prompt})
        
        return await self.chat_completion(messages, temperature=temperature)
    
    async def generate_json(
        self,
        prompt: str,
        system_prompt: Optional[str] = None,
    ) -> Dict[str, Any]:
        """
        Generate and parse JSON response.
        
        Args:
            prompt: User prompt requesting JSON
            system_prompt: Optional system prompt
            
        Returns:
            Parsed JSON dict
        """
        json_system = """You are a helpful assistant that responds ONLY with valid JSON.
Do not include any text, markdown, or explanations outside of the JSON structure.
Respond with a valid JSON object or array."""
        
        if system_prompt:
            full_system = f"{json_system}\n\n{system_prompt}"
        else:
            full_system = json_system
        
        response = await self.generate_text(
            prompt,
            system_prompt=full_system,
            temperature=0.2,  # Lower temperature for structured output
        )
        
        # Try to extract JSON from response
        try:
            # Remove markdown code blocks if present
            if "```json" in response:
                response = response.split("```json")[1].split("```")[0].strip()
            elif "```" in response:
                response = response.split("```")[1].split("```")[0].strip()
            
            return json.loads(response)
        except json.JSONDecodeError as e:
            # Fallback: return error in structured format
            return {"error": "Failed to parse JSON", "raw_response": response}


# Global client instance
_client: Optional[GroqClient] = None


def get_client() -> GroqClient:
    """Get or create the global Groq client instance."""
    global _client
    if _client is None:
        _client = GroqClient()
    return _client


async def test_groq_connection() -> str:
    """Test function to verify Groq API is working."""
    client = get_client()
    try:
        response = await client.generate_text(
            "Say 'Groq API is working!' in one sentence.",
            temperature=0.1,
        )
        return response
    except Exception as e:
        raise Exception(f"Groq connection test failed: {str(e)}")

