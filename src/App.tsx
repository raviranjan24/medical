import { Routes, Route } from "react-router-dom";
import LoginForm from "./components/auth/LoginForm";
import Dashboard from "./screens/dashboard";
import VisionCenter from "./components/VisionCenter";
import DoctorPanel from "./components/doctor-panel";
import NotFound from "./screens/not-found";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<LoginForm />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/vision-center" element={
        <RoleRoute allowedRoles={["user"]}>
          <VisionCenter />
        </RoleRoute>
      } />
      <Route path="/doctor-panel" element={
        <RoleRoute allowedRoles={["doctor"]}>
          <DoctorPanel />
        </RoleRoute>
      } />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
