from ai.groq_client import ask_groq

response = ask_groq(
    "Summarize this meeting: Dr. Rajesh agreed to prescribe our diabetes medicine."
)

print(response)