import { Link } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "Arial",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: "240px",
          background: "#1E293B",
          color: "white",
          padding: "20px",
        }}
      >
        <h2>AI CRM</h2>

        <hr />

        <p>
          <Link
            to="/"
            style={{ color: "white", textDecoration: "none" }}
          >
            🏠 Dashboard
          </Link>
        </p>

        <p>
          <Link
            to="/hcp"
            style={{ color: "white", textDecoration: "none" }}
          >
            👨‍⚕️ HCP List
          </Link>
        </p>

        <p>
          <Link
            to="/log"
            style={{ color: "white", textDecoration: "none" }}
          >
            📝 Log Interaction
          </Link>
        </p>

        <p>
          <Link
            to="/chat"
            style={{ color: "white", textDecoration: "none" }}
          >
            💬 AI Chat
          </Link>
        </p>

        <p>
          <Link
            to="/meeting"
            style={{ color: "white", textDecoration: "none" }}
          >
            📅 Meeting Preparation
          </Link>
        </p>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1 }}>
        <div
          style={{
            background: "#2563EB",
            color: "white",
            padding: "18px",
            fontSize: "22px",
            fontWeight: "bold",
          }}
        >
          AI CRM Dashboard
        </div>

        <div style={{ padding: "25px" }}>
          {children}
        </div>
      </div>
    </div>
  );
}