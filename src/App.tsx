 import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Transfers from "./pages/Transfers";
import Payments from "./pages/Payments";

function isSessionValid() {
  const authenticated =
    localStorage.getItem("cedibank_demo_authenticated") === "true";

  const expiry = Number(
    localStorage.getItem("cedibank_demo_expires_at")
  );

  return authenticated && expiry > Date.now();
}

// Shared protected route
function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const navigate = useNavigate();

  useEffect(() => {
    const checkSession = () => {
      if (!isSessionValid()) {
        localStorage.removeItem("cedibank_demo_authenticated");
        localStorage.removeItem("cedibank_demo_expires_at");

        navigate("/", { replace: true });
      }
    };

    checkSession();

    const timer = window.setInterval(checkSession, 1000);

    window.addEventListener("storage", checkSession);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("storage", checkSession);
    };
  }, [navigate]);

  return isSessionValid() ? (
    <>{children}</>
  ) : (
    <Navigate to="/" replace />
  );
}

// Login route
function LoginRoute() {
  return isSessionValid() ? (
    <Navigate to="/dashboard" replace />
  ) : (
    <Login />
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginRoute />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/transfers"
          element={
            <ProtectedRoute>
              <Transfers />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payments"
          element={
            <ProtectedRoute>
              <Payments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
        />

        <Route
          path="/accounts"
          element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
        />

        <Route
          path="/cards"
          element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
        />

        <Route
          path="/settings"
          element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
        />

        <Route
          path="/support"
          element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;