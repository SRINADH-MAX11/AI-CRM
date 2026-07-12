from groq import Groq

client = Groq(api_key="YOUR_NEW_GROQ_API_KEY")

response = client.chat.completions.create(
    model="gemma2-9b-it",
    messages=[
        {
            "role": "user",
            "content": "Hello"
        }
    ]
)

print(response.choices[0].message.content)