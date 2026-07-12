import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

export default function Dashboard() {
  const [hcpCount, setHcpCount] = useState(0);
  const [interactionCount, setInteractionCount] = useState(0);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const hcpRes = await axios.get("http://127.0.0.1:8000/hcp");
      const interactionRes = await axios.get(
        "http://127.0.0.1:8000/interaction"
      );

      setHcpCount(hcpRes.data.length);
      setInteractionCount(interactionRes.data.length);
    } catch (err) {
      console.log(err);
    }
  };

  const cardStyle = {
    background: "white",
    borderRadius: "12px",
    padding: "25px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
    minWidth: "220px",
  };

  return (
    <Layout>
      <h1>📊 AI CRM Dashboard</h1>

      <p style={{ color: "#666" }}>
        Welcome to your AI-powered Healthcare CRM.
      </p>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "30px",
          flexWrap: "wrap",
        }}
      >
        <div style={cardStyle}>
          <h2>{hcpCount}</h2>
          <p>Total HCPs</p>
        </div>

        <div style={cardStyle}>
          <h2>{interactionCount}</h2>
          <p>Total Interactions</p>
        </div>

        <div style={cardStyle}>
          <h2>{interactionCount}</h2>
          <p>Completed Visits</p>
        </div>

        <div style={cardStyle}>
          <h2>{Math.max(0, hcpCount - interactionCount)}</h2>
          <p>Pending Follow-ups</p>
        </div>
      </div>

      <div
        style={{
          marginTop: "40px",
          background: "#EFF6FF",
          padding: "20px",
          borderRadius: "12px",
        }}
      >
        <h2>🤖 AI CRM Insights</h2>

        <ul>
          <li>Total registered HCPs: {hcpCount}</li>
          <li>Total interactions recorded: {interactionCount}</li>
          <li>
            AI can recommend follow-ups, summarize interactions, prepare meetings,
            and answer CRM queries.
          </li>
        </ul>
      </div>
    </Layout>
  );
}