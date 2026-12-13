
from app.graphs.bus_assistant import bus_assistant
from app.schemas.chat import ChatRequest


def process_chat(request: ChatRequest) -> dict:
    result = bus_assistant.invoke(
        {
            "message": request.message.strip(),
            "language": request.language,
            "reply": "",
        }
    )

    return {
        "success": True,
        "reply": result["reply"],
        "language": request.language,
        "city": "Vijayawada",
        "mode": "simulated",
    }
