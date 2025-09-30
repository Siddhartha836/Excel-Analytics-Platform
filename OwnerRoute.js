import React from "react";
import { Navigate } from "react-router-dom";

function OwnerRoute({ children }) {
  const ownerToken = localStorage.getItem("ownerToken");
  const userRole = localStorage.getItem("userRole");

  if (!ownerToken || userRole !== "owner") {
    return <Navigate to="/owner/login" replace />;
  }

  return children;
}

export default OwnerRoute; 