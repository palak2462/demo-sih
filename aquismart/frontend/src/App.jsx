import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import GISMap from "./pages/GISMap";
import AIInsights from "./pages/AIInsights";
import Documents from "./pages/Documents";
import Approvals from "./pages/Approvals";
import Sidebar from "./components/Sidebar";
import ModulePage from "./pages/ModulePage";
import Parcels from "./pages/Parcels";
import Workflow from "./pages/Workflow";
import Notifications from "./pages/Notifications";

const modules = [
  ["Workflow", "Track every acquisition milestone from notification to possession.", "/workflow"],
  ["Objections & Hearings", "Review objections, schedule hearings and record decisions.", "/objections"],
  ["Awards", "Prepare and monitor award statements across active projects.", "/awards"],
  ["Compensation", "Monitor compensation calculations, sanctions and disbursements.", "/compensation"],
  ["Possession", "Coordinate possession handover and field completion records.", "/possession"],
  ["R&R", "Support rehabilitation and resettlement commitments for affected families.", "/r-and-r"],
  ["Field Verification", "Capture field inspections and verify parcel-level information.", "/field-verification"],
  ["Grievances", "Manage citizen grievances with transparent resolution tracking.", "/grievances"],
  ["Analytics", "Explore acquisition performance across districts and projects.", "/analytics"],
  ["Risk Intelligence", "Prioritize projects and parcels that need intervention.", "/risk-intelligence"],
  ["Delay Prediction", "Forecast schedule pressure before milestones slip.", "/delay-prediction"],
  ["Anomaly Detection", "Surface unusual records, conflicts and process exceptions.", "/anomaly-detection"],
  ["What-If Simulation", "Model the impact of decisions on cost and timelines.", "/what-if-simulation"],
  ["Smart Alerts", "Keep teams ahead of deadlines, risks and pending actions.", "/smart-alerts"],
  ["Reports", "Generate decision-ready reports for leadership and public review.", "/reports"],
  ["Public Portal", "Share acquisition updates and public-facing project information.", "/public-portal"],
  ["Administration", "Configure users, roles, districts and platform settings.", "/administration"],
];

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/parcels" element={<Parcels />} />
            <Route path="/workflow" element={<Workflow />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/gis" element={<GISMap />} />
            <Route path="/ai" element={<AIInsights />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/approvals" element={<Approvals />} />
            {modules.map(([title, description, path]) => (
              <Route
                element={<ModulePage description={description} title={title} />}
                key={path}
                path={path}
              />
            ))}
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;