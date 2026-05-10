from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from app.schemas.chat_request import ChatRequest
from app.services.ollama_service import ollama_service

router = APIRouter()

@router.post("/chat")
async def chat(request: ChatRequest):
    try:
        return StreamingResponse(
            ollama_service.stream_response(request),
            media_type="text/plain",
            headers={
                "Cache-Control": "no-cache",
                "X-Accel-Buffering": "no",
                "Transfer-Encoding": "chunked",
            }
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/health")
async def health():
    return {"status": "ok"}
