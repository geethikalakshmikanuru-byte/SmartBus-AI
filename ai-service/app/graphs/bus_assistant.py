
from typing import TypedDict

from langgraph.graph import END, START, StateGraph

from app.services.ollama_service import get_ollama_model


class BusAssistantState(TypedDict):
    message: str
    language: str
    reply: str


def generate_reply(state: BusAssistantState) -> dict:
    model = get_ollama_model()

    language_names = {
        "en": "English",
        "te": "Telugu",
        "hi": "Hindi",
    }

    language = language_names.get(
        state["language"], "English"
    )

    prompt = f"""
You are SmartBus AI, an assistant for a simulated
Vijayawada city bus transit application.

LANGUAGE REQUIREMENTS:
- Reply entirely in {language}.
- Use native script for Telugu and Hindi.
- Do not translate into another language.
- Produce the final answer directly.
- Do not include translation notes.

ACCURACY REQUIREMENTS:
- This application uses simulated demo data.
- Never claim to have live GPS information.
- Never invent bus numbers, routes, stops,
  schedules, arrival times or transport services.
- Only provide specific transit information when
  verified context is available.
- If information is unavailable, say so clearly.
- Never present guesses as confirmed facts.

BEHAVIOUR:
- Understand natural-language questions.
- Be polite, helpful and concise.
- Assist users with Vijayawada city buses.

USER QUESTION:
{state["message"]}
"""

    response = model.invoke(prompt)

    reply = str(response.content).strip()

    if not reply:
        reply = {
            "en": "Sorry, I could not generate a response. Please try again.",
            "te": "క్షమించండి, సమాధానం ఇవ్వలేకపోయాను. దయచేసి మళ్లీ ప్రయత్నించండి.",
            "hi": "क्षमा करें, मैं उत्तर नहीं दे सका। कृपया पुनः प्रयास करें।",
        }.get(state["language"], "Please try again.")

    return {"reply": reply}


def build_bus_assistant():
    workflow = StateGraph(BusAssistantState)

    workflow.add_node("generate_reply", generate_reply)

    workflow.add_edge(START, "generate_reply")
    workflow.add_edge("generate_reply", END)

    return workflow.compile()


bus_assistant = build_bus_assistant()
