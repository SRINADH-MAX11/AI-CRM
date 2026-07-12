import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import HCP from "./pages/HCP";
import Interaction from "./pages/Interaction";
import Chat from "./pages/Chat";
import MeetingPreparation from "./pages/MeetingPreparation";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/hcp" element={<HCP />} />
      <Route path="/log" element={<Interaction />} />
      <Route path="/chat" element={<Chat />} />
      <Route path="/meeting" element={<MeetingPreparation />} />
    </Routes>
  );
}

export default App;