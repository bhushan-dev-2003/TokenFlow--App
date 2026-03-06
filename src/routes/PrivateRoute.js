import { Navigate } from "react-router-dom";
import { useContext } from "react";
import userContext from "../Context/userContext";

const ProtectedRoute = ({ children, allowedRole }) => {

  const { user } = useContext(userContext);

  // Not Logged In
  if (!user?.login) {
    return <Navigate to="/login" />;
  }

  // Role Check
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;