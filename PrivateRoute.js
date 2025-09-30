import React from "react";
import { Navigate, useLocation } from "react-router-dom";

function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("userRole");
  const location = useLocation();

  if (!token || userRole !== "user") {
    if (location.pathname !== "/login") {
      // Only show alert if not already on login page
      console.log("Please login first to access this feature.");
    }
    return <Navigate to="/login" replace />;
  }
  
  return children;
}

export default PrivateRoute;