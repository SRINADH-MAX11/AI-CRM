from ai.langgraph_agent import graph

result = graph.invoke(
    {
        "action": "next",
        "doctor": "Raj Kumar",
        "discussion": "Doctor liked the new diabetes drug.",
        "result": ""
    }
)

print(result)