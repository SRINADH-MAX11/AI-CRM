from typing import TypedDict
from langgraph.graph import StateGraph, END

from ai_agent import (
    prepare_meeting,
    followup_recommendation,
)


# ==========================================
# CRM State
# ==========================================

class CRMState(TypedDict):
    action: str
    doctor: str
    discussion: str
    result: str


# ==========================================
# Tool 1
# ==========================================

def log_interaction(state: CRMState):

    state["result"] = (
        f"Interaction successfully logged for Dr. {state['doctor']}"
    )

    return state


# ==========================================
# Tool 2
# ==========================================

def edit_interaction(state: CRMState):

    state["result"] = (
        f"Interaction successfully updated for Dr. {state['doctor']}"
    )

    return state


# ==========================================
# Tool 3
# ==========================================

def get_hcp_details(state: CRMState):

    state["result"] = (
        f"""
Doctor : {state['doctor']}

Hospital : Apollo Hospital

Specialty : Cardiology

City : Hyderabad

Status : Active
"""
    )

    return state


# ==========================================
# Tool 4
# ==========================================

def meeting_preparation(state: CRMState):

    state["result"] = prepare_meeting(
        state["doctor"],
        state["discussion"],
    )

    return state


# ==========================================
# Tool 5
# ==========================================

def next_best_action(state: CRMState):

    state["result"] = followup_recommendation(
        state["doctor"],
        state["discussion"],
    )

    return state


# ==========================================
# Router
# ==========================================

def router(state: CRMState):

    action = state["action"]

    if action == "log":
        return "log"

    if action == "edit":
        return "edit"

    if action == "hcp":
        return "hcp"

    if action == "prepare":
        return "prepare"

    if action == "next":
        return "next"

    return END


# ==========================================
# LangGraph
# ==========================================

workflow = StateGraph(CRMState)

workflow.add_node("log", log_interaction)

workflow.add_node("edit", edit_interaction)

workflow.add_node("hcp", get_hcp_details)

workflow.add_node("prepare", meeting_preparation)

workflow.add_node("next", next_best_action)


workflow.set_conditional_entry_point(
    router,
    {
        "log": "log",
        "edit": "edit",
        "hcp": "hcp",
        "prepare": "prepare",
        "next": "next",
    },
)

workflow.add_edge("log", END)
workflow.add_edge("edit", END)
workflow.add_edge("hcp", END)
workflow.add_edge("prepare", END)
workflow.add_edge("next", END)

graph = workflow.compile()