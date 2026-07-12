from fastapi import APIRouter
from pydantic import BaseModel

from ai.langgraph_agent import graph

router = APIRouter()


class ChatRequest(BaseModel):
    message: str
    doctor: str = ""
    discussion: str = ""


@router.post("/chat")
def chat(request: ChatRequest):

    message = request.message.lower()

    if "meeting" in message or "prepare" in message:
        action = "prepare"

    elif "follow" in message or "next" in message:
        action = "next"

    elif "search" in message or "doctor" in message:
        action = "hcp"

    elif "edit" in message:
        action = "edit"

    else:
        action = "log"

    result = graph.invoke(
        {
            "action": action,
            "doctor": request.doctor,
            "discussion": request.discussion,
            "result": "",
        }
    )

    return {
        "reply": result["result"]
    }