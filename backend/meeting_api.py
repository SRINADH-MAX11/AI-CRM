from fastapi import APIRouter
from pydantic import BaseModel

from ai.langgraph_agent import graph

router = APIRouter()


class MeetingRequest(BaseModel):
    doctor: str
    discussion: str


@router.post("/meeting-preparation")
def meeting_preparation(data: MeetingRequest):

    result = graph.invoke(
        {
            "action": "prepare",
            "doctor": data.doctor,
            "discussion": data.discussion,
            "result": ""
        }
    )

    return {
        "meeting_plan": result["result"]
    }