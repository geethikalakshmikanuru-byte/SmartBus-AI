
from fastapi import APIRouter, HTTPException

from app.schemas.chat import ChatRequest, ChatResponse
from app.services.chat_service import process_chat

router = APIRouter(prefix="/chat", tags=["AI Chat"])


@router.post("/query", response_model=ChatResponse)
async def chat_query(request: ChatRequest):
    try:
        return process_chat(request)

    except Exception:
        raise HTTPException(
            status_code=503,
            detail="The AI assistant is temporarily unavailable. Please try again.",
        )
