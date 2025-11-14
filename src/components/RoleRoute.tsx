import { Navigate } from "react-router-dom";
import { getUser, isAuthenticated } from "../utils/auth";

const RoleRoute = ({ children, allowedRoles = [] }:any) => {
  if (!isAuthenticated()) return <Navigate to="/" replace />;
  const user = getUser();
  if (!user || !allowedRoles.includes(user.role)) return <Navigate to="/dashboard" replace />;
  return children;
};

export default RoleRoute;
