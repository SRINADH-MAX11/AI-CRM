import { useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

export default function MeetingPreparation() {
  const [doctor, setDoctor] = useState("");
  const [discussion, setDiscussion] = useState("");
  const [meetingPlan, setMeetingPlan] = useState("");
  const [loading, setLoading] = useState(false);

  const generateMeetingPlan = async () => {
    if (!doctor || !discussion) {
      alert("Please fill all fields.");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/meeting-preparation",
        {
          doctor,
          discussion,
        }
      );

      setMeetingPlan(res.data.meeting_plan);

    } catch (err) {
      console.log(err);
      alert("Unable to generate meeting preparation.");
    }

    setLoading(false);
  };

  return (
    <Layout>
      <h1>Meeting Preparation</h1>

      <br />

      <input
        type="text"
        placeholder="Doctor Name"
        value={doctor}
        onChange={(e) => setDoctor(e.target.value)}
        style={{ width: "400px", padding: "10px" }}
      />

      <br /><br />

      <textarea
        rows="8"
        placeholder="Previous Discussion"
        value={discussion}
        onChange={(e) => setDiscussion(e.target.value)}
        style={{
          width: "600px",
          padding: "10px",
        }}
      />

      <br /><br />

      <button onClick={generateMeetingPlan}>
        {loading ? "Generating..." : "Generate Meeting Plan"}
      </button>

      {meetingPlan && (
        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            background: "#f5f5f5",
            borderRadius: "8px",
          }}
        >
          <h2>AI Meeting Preparation</h2>

          <pre
            style={{
              whiteSpace: "pre-wrap",
            }}
          >
            {meetingPlan}
          </pre>
        </div>
      )}
    </Layout>
  );
}