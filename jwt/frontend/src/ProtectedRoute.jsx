import { useContext } from "react";
import { Navigate } from "react-router-dom";
import ApiContext from "./ApiContext";

export default function ProtectedRoute({ children }) {
  const api = useContext(ApiContext);

  // Check if user has a token
  const hasToken = !!api.key;

  // If no token, redirect to login
  if (!hasToken) {
    return <Navigate to="/login" replace />;
  }

  // User has token, allow access
  return children;
}
