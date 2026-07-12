import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

function Hcp() {
  const [doctor, setDoctor] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [hospital, setHospital] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");

  const [hcps, setHcps] = useState([]);

  useEffect(() => {
    loadHCPs();
  }, []);

  const loadHCPs = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/hcp");
      setHcps(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const saveHCP = async () => {
    const data = {
      name: doctor,
      specialty,
      hospital,
      city,
      email,
    };

    try {
      await axios.post("http://127.0.0.1:8000/hcp", data);

      alert("✅ HCP Saved Successfully!");

      setDoctor("");
      setSpecialty("");
      setHospital("");
      setCity("");
      setEmail("");

      loadHCPs();
    } catch (err) {
      console.log(err);
      alert("Error saving HCP");
    }
  };

  const inputStyle = {
    width: "350px",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  };

  return (
    <Layout>
      <h1>👨‍⚕️ Healthcare Professional Management</h1>

      <div
        style={{
          background: "#ffffff",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          marginTop: "20px",
        }}
      >
        <h2>Create New HCP</h2>

        <br />

        <input
          style={inputStyle}
          placeholder="Doctor Name"
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
        />

        <br /><br />

        <input
          style={inputStyle}
          placeholder="Specialty"
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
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
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <br /><br />

        <input
          style={inputStyle}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <button
          onClick={saveHCP}
          style={{
            background: "#2563EB",
            color: "white",
            padding: "12px 24px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Save HCP
        </button>
      </div>

      <div
        style={{
          marginTop: "40px",
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2>Registered Healthcare Professionals</h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#2563EB",
                color: "white",
              }}
            >
              <th style={{ padding: "12px" }}>Doctor</th>
              <th>Specialty</th>
              <th>Hospital</th>
              <th>City</th>
              <th>Email</th>
            </tr>
          </thead>

          <tbody>
            {hcps.map((hcp) => (
              <tr key={hcp.id}>
                <td style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>
                  {hcp.name}
                </td>

                <td style={{ borderBottom: "1px solid #ddd" }}>
                  {hcp.specialty}
                </td>

                <td style={{ borderBottom: "1px solid #ddd" }}>
                  {hcp.hospital}
                </td>

                <td style={{ borderBottom: "1px solid #ddd" }}>
                  {hcp.city}
                </td>

                <td style={{ borderBottom: "1px solid #ddd" }}>
                  {hcp.email}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default Hcp;