import os
from dotenv import load_dotenv
from langchain_groq import ChatGroq

load_dotenv()

llm = ChatGroq(
    api_key=os.getenv("GROQ_API_KEY"),
    model=os.getenv("MODEL_NAME", "gemma2-9b-it"),
)


# ==========================================
# Interaction Summary
# ==========================================

def summarize_interaction(text: str) -> str:

    prompt = f"""
You are an AI CRM assistant for pharmaceutical sales representatives.

Summarize the following HCP interaction into exactly 3 concise bullet points.

Interaction:
{text}
"""

    response = llm.invoke(prompt)

    return response.content


# ==========================================
# Meeting Preparation
# ==========================================

def prepare_meeting(doctor: str, discussion: str) -> str:

    prompt = f"""
You are an experienced Pharmaceutical CRM Assistant.

A medical representative is going to meet the following doctor.

Doctor:
{doctor}

Previous Interaction:
{discussion}

Generate:

1. Meeting Objective

2. Discussion Points

3. Questions to Ask

4. Documents to Carry

5. Recommended Next Action

Keep the response professional and concise.
"""

    response = llm.invoke(prompt)

    return response.content


# ==========================================
# Follow-up Recommendation
# ==========================================

def followup_recommendation(doctor: str, discussion: str) -> str:

    prompt = f"""
You are an AI CRM Assistant.

Doctor:
{doctor}

Previous Discussion:
{discussion}

Suggest the best follow-up plan.

Include:

• Next Visit Timing

• Product to Discuss

• Clinical Material to Carry

• Expected Outcome

Return only concise bullet points.
"""

    response = llm.invoke(prompt)

    return response.content