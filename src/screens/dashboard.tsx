import { FaUserMd, FaUsers} from "react-icons/fa";
import { getUser } from "../utils/auth";
import Navbar from "../navigation/navbar";
import "./Dashboard.css";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const user = getUser() || {};
  const navigate = useNavigate();
  return (
    <div className="he-layout">
      <Navbar />
      <main className="he-main">
        <header className="he-topbar">
          <div>
            <h1 className="he-title">Good morning, <span className="he-accent">{user.name ?? "Guest"}</span></h1>
          </div>
          <div className="he-topbar-right">
            <div className="he-role">{(user.role || "").toUpperCase()}</div>
          </div>
        </header>
        {user.role === "user" ? (
          <button className="btn btn-primary" onClick={() => navigate("/vision-center")}>
            <FaUsers className="he-icon" /> <span>Register New Patient</span>
          </button>
        ) : user.role === "doctor" ? (
          <button className="btn btn-primary" onClick={() => navigate("/doctor-panel")}>
            <FaUserMd className="he-icon" /> <span>Patient Queue</span>
          </button>
        ) : (
          <div className="he-muted">No role assigned</div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;