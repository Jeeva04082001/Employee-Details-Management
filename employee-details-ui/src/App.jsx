import { Routes, Route, Navigate } from "react-router-dom";
import PageLayout from "./components/layout/PageLayout";
import EmployeeDetails from "./pages/EmployeeDetails";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    <>
      <PageLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/employees" />} />
          <Route path="/employees" element={<EmployeeDetails />} />

          {/* Future pages */}
          <Route path="/documents" element={<div>Documents</div>} />
          <Route path="/settings" element={<div>Settings</div>} />
        </Routes>
      </PageLayout>

      <ToastContainer position="top-right" />
    </>
  );
}
