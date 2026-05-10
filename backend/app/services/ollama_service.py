import httpx
import json
from app.core.config import settings
from app.core.constants import OLLAMA_CHAT_ENDPOINT
from app.schemas.chat_request import ChatRequest
from app.schemas.chat_response import ChatResponse

class OllamaService:
    def __init__(self):
        self.base_url = settings.OLLAMA_BASE_URL

    async def stream_response(self, request: ChatRequest):
        url = f"{self.base_url}{OLLAMA_CHAT_ENDPOINT}"
        
        payload = {
            "model": request.model or settings.DEFAULT_MODEL,
            "messages": [
                {"role": m.role, "content": m.content} for m in request.history
            ] + [{"role": "user", "content": request.message}],
            "stream": True
        }

        async with httpx.AsyncClient(
            timeout=httpx.Timeout(connect=10.0, read=300.0, write=30.0, pool=10.0)
        ) as client:
            try:
                async with client.stream("POST", url, json=payload) as response:
                    response.raise_for_status()
                    async for line in response.aiter_lines():
                        if line:
                            chunk = json.loads(line)
                            if "message" in chunk:
                                yield chunk["message"].get("content", "")
                            if chunk.get("done"):
                                break
            except httpx.ConnectError:
                yield "Error: Could not connect to Ollama. Please make sure Ollama is running at http://localhost:11434"
            except httpx.HTTPStatusError as e:
                if e.response.status_code == 404:
                    yield f"Error: Model '{request.model or settings.DEFAULT_MODEL}' not found. Please run 'ollama pull {request.model or settings.DEFAULT_MODEL}' in your terminal."
                else:
                    yield f"Error: Ollama returned an error: {str(e)}"
            except Exception as e:
                import traceback
                print(f"Error in stream_response: {str(e)}")
                traceback.print_exc()
                yield f"Error: An unexpected error occurred: {str(e)}"

ollama_service = OllamaService()
