import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/auth-context";

// The Products page only opens with a token (Home stays public). Anyone
// else is sent to Login, remembering where they were headed.
export function ProtectedRoute({ children }) {
  const { token } = useAuth();
  const location = useLocation();

  if (!token) {
    return <Navigate to="/Login" replace state={{ from: location }} />;
  }

  return children;
}

// Login and Register are for signed-out visitors only. A signed-in user
// goes back inside (to the page they originally wanted, if there is one).
export function GuestRoute({ children }) {
  const { token } = useAuth();
  const location = useLocation();

  if (token) {
    const from = location.state?.from;
    const destination =
      from?.pathname && from.pathname !== "/Login" && from.pathname !== "/Register"
        ? `${from.pathname}${from.search || ""}`
        : "/";

    return <Navigate to={destination} replace />;
  }

  return children;
}
