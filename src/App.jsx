import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./components/Layout/MainLayout";
import Dashboard from "./components/dashboard";
import LoanTypeSelector from "./components/leadcreation/Type/LoanTypeSelector";
import LoanJourney from "./components/leadcreation/Lap/LoanJourney";
import "./index.css";

const Placeholder = ({ title }) => (
  <div style={{ padding: "40px", fontSize: "28px", textAlign: "center" }}>
    <h1>📄 {title}</h1>
    <p style={{ fontSize: "18px", color: "#64748b", marginTop: "20px" }}>
      This page is under construction.
    </p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />

          <Route path="dashboard" element={<Dashboard />} />

          {/* === NEW LEAD FLOW === */}
          <Route path="lead/create" element={<LoanTypeSelector />} />
          <Route path="lead/create/journey" element={<LoanJourney />} />

          <Route path="lead/view" element={<Placeholder title="View Lead" />} />

          {/* Baaki routes same */}
          <Route path="bureau-check" element={<Placeholder title="Bureau Check" />} />
          <Route path="bank-analyzer" element={<Placeholder title="Bank Analyzer" />} />
          <Route path="task/my-task" element={<Placeholder title="My Task" />} />

          {/* ... baaki sab routes same rakh do ... */}

          <Route path="*" element={<Placeholder title="404 - Page Not Found" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;