import { useNavigate } from "react-router-dom";
import { FaUserMd, FaUsers, FaHome } from "react-icons/fa";
import { getUser, removeUser } from "../utils/auth";
import { toast } from "react-toastify";

export default function Navbar() {
  const navigate = useNavigate();
  const user = getUser() || {};
  const handleLogout = () => {
      removeUser();
      navigate("/");
      toast.success("Logout Successful...");
    };
  return (
    <aside className="he-sidebar">
      <div className="he-brand">HealthEase</div>
      <nav className="he-nav">
        <button className="he-nav-item" onClick={() => navigate("/dashboard")}>
          <FaHome className="he-icon" /> <span>Dashboard</span>
        </button>

        {user.role === "user" ? (
          <button className="he-nav-item" onClick={() => navigate("/vision-center")}>
            <FaUsers className="he-icon" /> <span>Register Patient</span>
          </button>
        ) : user.role === "doctor" ? (
          <button className="he-nav-item" onClick={() => navigate("/doctor-panel")}>
            <FaUserMd className="he-icon" /> <span>Patient Queue</span>
          </button>
        ) : (
          <div className="he-muted">No role assigned</div>
        )}
      </nav>
      <div className="he-sidebar-footer">
        <button className="he-logout" onClick={handleLogout}>Logout</button>
      </div>
    </aside>
  );
}
