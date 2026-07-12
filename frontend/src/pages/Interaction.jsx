import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

function Interaction() {
  const [doctor, setDoctor] = useState("");
  const [hospital, setHospital] = useState("");
  const [date, setDate] = useState("");
  const [discussion, setDiscussion] = useState("");

  const [response, setResponse] = useState(null);
  const [interactions, setInteractions] = useState([]);

  useEffect(() => {
    loadInteractions();
  }, []);

  const loadInteractions = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/interaction");
      setInteractions(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const saveInteraction = async () => {
    const data = {
      doctor,
      hospital,
      date,
      discussion,
    };

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/interaction",
        data
      );

      alert("✅ Interaction Logged Successfully!");

      setResponse(res.data);

      setDoctor("");
      setHospital("");
      setDate("");
      setDiscussion("");

      loadInteractions();

    } catch (err) {
      console.log(err);
      alert("Unable to save interaction.");
    }
  };

  const inputStyle = {
    width: "400px",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  };

  return (
    <Layout>

      <h1>📝 Log Interaction</h1>

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >

        <input
          style={inputStyle}
          placeholder="Doctor Name"
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
        />

        <br /><br />

        <input
          style={inputStyle}
          placeholder="Hospital"
          value={hospital}
          onChange={(e) => setHospital(e.target.value)}
        />

        <br /><br />

        <input
          style={inputStyle}
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <br /><br />

        <textarea
          rows="6"
          style={{
            width: "600px",
            padding: "10px",
            borderRadius: "8px",
          }}
          placeholder="Discussion"
          value={discussion}
          onChange={(e) => setDiscussion(e.target.value)}
        />

        <br /><br />

        <button
          onClick={saveInteraction}
          style={{
            background: "#2563EB",
            color: "white",
            border: "none",
            padding: "12px 24px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Save Interaction
        </button>

      </div>

      {response && (

        <div
          style={{
            marginTop: "30px",
            background: "#EFF6FF",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h2>🤖 AI Summary</h2>

          <pre
            style={{
              whiteSpace: "pre-wrap",
            }}
          >
            {response.summary}
          </pre>

        </div>

      )}

      <div
        style={{
          marginTop: "40px",
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >

        <h2>Interaction History</h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >

          <thead>

            <tr
              style={{
                background: "#2563EB",
                color: "white",
              }}
            >
              <th style={{ padding: "10px" }}>Doctor</th>
              <th>Hospital</th>
              <th>Date</th>
              <th>Discussion</th>
            </tr>

          </thead>

          <tbody>

            {interactions.map((item) => (

              <tr key={item.id}>

                <td style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>
                  {item.doctor}
                </td>

                <td style={{ borderBottom: "1px solid #ddd" }}>
                  {item.hospital}
                </td>

                <td style={{ borderBottom: "1px solid #ddd" }}>
                  {item.date}
                </td>

                <td style={{ borderBottom: "1px solid #ddd" }}>
                  {item.discussion}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </Layout>
  );
}

export default Interaction;