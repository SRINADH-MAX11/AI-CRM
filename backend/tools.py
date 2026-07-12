from langchain_core.tools import tool


@tool
def log_interaction(interaction: str):
    """Logs an HCP interaction."""
    return f"Interaction logged successfully:\n{interaction}"


@tool
def edit_interaction(interaction_id: int, updated_text: str):
    """Edits an existing interaction."""
    return f"Interaction {interaction_id} updated successfully."


@tool
def search_hcp(name: str):
    """Searches for an HCP."""
    return f"""
Doctor: {name}

Hospital: Apollo Hospital

Speciality: Cardiology

Last Visit: 08-Jul-2026
"""


@tool
def followup_recommendation(summary: str):
    """Generates AI follow-up recommendations."""
    return """
Recommended Follow-up:

• Visit again in 7 days

• Share latest clinical paper

• Discuss new product launch
"""


@tool
def meeting_preparation(doctor: str):
    """Prepares meeting notes for a doctor."""
    return f"""
Meeting Preparation

Doctor:
{doctor}

Suggested Topics

• Discuss latest product

• Ask for feedback

• Share efficacy data

• Handle pricing objections
"""