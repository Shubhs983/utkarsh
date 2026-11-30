
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminVerification from "./pages/AdminVerification";

import TeacherLogin from "./pages/TeacherLogin";
import TeacherHome from "./pages/TeacherHome";
import TeacherClassroom from "./pages/TeacherClassroom";
import TeacherNGO from "./pages/TeacherNGO";

import "./styles.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin/login" replace />} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/verification" element={<AdminVerification />} />

        <Route path="/teacher/login" element={<TeacherLogin />} />
        <Route path="/teacher/home" element={<TeacherHome />} />
        <Route path="/teacher/classroom" element={<TeacherClassroom />} />
        <Route path="/teacher/ngo" element={<TeacherNGO />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
