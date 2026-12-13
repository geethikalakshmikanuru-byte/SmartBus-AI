
from typing import Literal

from pydantic import BaseModel, Field


class ChatRequest(BaseModel):
    message: str = Field(
        ...,
        min_length=1,
        max_length=1000,
        description="User's message or bus-related query",
    )
    language: Literal["en", "te", "hi"] = Field(
        default="en",
        description="Preferred language: English, Telugu, or Hindi",
    )


class ChatResponse(BaseModel):
    success: bool
    reply: str
    language: Literal["en", "te", "hi"]
    city: str = "Vijayawada"
    mode: str = "simulated"
