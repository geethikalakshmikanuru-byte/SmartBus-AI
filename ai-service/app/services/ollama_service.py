
from langchain_ollama import ChatOllama

from app.core.settings import settings


def get_ollama_model():
    return ChatOllama(
        model=settings.ollama_model,
        base_url=settings.ollama_base_url,
        temperature=0.2,
    )
