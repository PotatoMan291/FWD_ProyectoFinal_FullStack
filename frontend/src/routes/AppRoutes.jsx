import { Routes, Route, Navigate } from "react-router-dom";

import SystemStatusPage from "../pages/SystemStatusPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<SystemStatusPage />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
