from sqlalchemy.orm import Session

from interaction_models import Interaction
from ai_agent import summarize_interaction
from ai.langgraph_agent import graph


# ==========================================
# Create Interaction
# ==========================================

def create_interaction(db: Session, data):

    # AI Summary
    summary = summarize_interaction(data.discussion)

    # LangGraph Follow-up Recommendation
    graph_result = graph.invoke(
        {
            "action": "followup",
            "doctor": data.doctor,
            "discussion": data.discussion,
            "result": "",
        }
    )

    followup = graph_result["result"]

    interaction = Interaction(
        doctor=data.doctor,
        hospital=data.hospital,
        date=data.date,
        discussion=data.discussion,
        summary=summary + "\n\n" + followup,
    )

    db.add(interaction)
    db.commit()
    db.refresh(interaction)

    return interaction


# ==========================================
# Get All Interactions
# ==========================================

def get_interactions(db: Session):
    return db.query(Interaction).all()


# ==========================================
# Edit Interaction
# ==========================================

def edit_interaction(db: Session, interaction_id: int, data):

    interaction = (
        db.query(Interaction)
        .filter(Interaction.id == interaction_id)
        .first()
    )

    if interaction is None:
        return None

    # Update fields
    interaction.doctor = data.doctor
    interaction.hospital = data.hospital
    interaction.date = data.date
    interaction.discussion = data.discussion

    # Generate new AI Summary
    summary = summarize_interaction(data.discussion)

    # Generate new AI Follow-up
    graph_result = graph.invoke(
        {
            "action": "followup",
            "doctor": data.doctor,
            "discussion": data.discussion,
            "result": "",
        }
    )

    interaction.summary = (
        summary
        + "\n\n"
        + graph_result["result"]
    )

    db.commit()
    db.refresh(interaction)

    return interaction