import { useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

export default function Chat() {
  const [doctor, setDoctor] = useState("");
  const [discussion, setDiscussion] = useState("");
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (message.trim() === "") return;

    const userMessage = {
      sender: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/chat",
        {
          message,
          doctor,
          discussion,
        }
      );

      const aiMessage = {
        sender: "ai",
        text: res.data.reply,
      };

      setMessages((prev) => [...prev, aiMessage]);

    } catch (err) {
      console.log(err);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Unable to contact AI.",
        },
      ]);
    }

    setMessage("");

    setLoading(false);
  };

  return (
    <Layout>

      <h1>🤖 AI CRM Assistant</h1>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >

        <input
          placeholder="Doctor Name"
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
          style={{
            width: "400px",
            padding: "10px",
          }}
        />

        <br /><br />

        <textarea
          rows="5"
          placeholder="Previous Discussion"
          value={discussion}
          onChange={(e) => setDiscussion(e.target.value)}
          style={{
            width: "600px",
            padding: "10px",
          }}
        />

      </div>

      <div
        style={{
          marginTop: "25px",
          background: "#f5f5f5",
          borderRadius: "12px",
          padding: "20px",
          minHeight: "350px",
          maxHeight: "450px",
          overflowY: "auto",
        }}
      >

        {messages.map((msg, index) => (

          <div
            key={index}
            style={{
              display: "flex",
              justifyContent:
                msg.sender === "user"
                  ? "flex-end"
                  : "flex-start",
              marginBottom: "15px",
            }}
          >

            <div
              style={{
                background:
                  msg.sender === "user"
                    ? "#2563EB"
                    : "#E5E7EB",

                color:
                  msg.sender === "user"
                    ? "white"
                    : "black",

                padding: "12px",

                borderRadius: "12px",

                maxWidth: "70%",
              }}
            >
              {msg.text}
            </div>

          </div>

        ))}

        {loading && (

          <p>
            🤖 AI is thinking...
          </p>

        )}

      </div>

      <br />

      <input
        placeholder="Ask your AI CRM Assistant..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{
          width: "80%",
          padding: "12px",
        }}
      />

      <button
        onClick={sendMessage}
        style={{
          marginLeft: "10px",
          padding: "12px 20px",
          background: "#2563EB",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Send
      </button>

    </Layout>
  );
}