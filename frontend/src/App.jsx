import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import NewInvention from "./pages/NewInvention";
import Analysis from "./pages/Analysis";
import History from "./pages/History";
import Report from "./pages/Report";
import WorkflowStudio from "./pages/WorkflowStudio";

function ProtectedRoute({ children }) {
  const loggedIn = localStorage.getItem("patent_logged_in");

  if (!loggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default function App() {
  const loggedIn = localStorage.getItem("patent_logged_in");

  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/workflow"
        element={
          <ProtectedRoute>
            <WorkflowStudio />
          </ProtectedRoute>
        }
      />

      <Route
        path="/new-invention"
        element={
          <ProtectedRoute>
            <NewInvention />
          </ProtectedRoute>
        }
      />

      <Route
        path="/analysis/:id"
        element={
          <ProtectedRoute>
            <Analysis />
          </ProtectedRoute>
        }
      />

      <Route
        path="/history"
        element={
          <ProtectedRoute>
            <History />
          </ProtectedRoute>
        }
      />

      <Route
        path="/report/:id"
        element={
          <ProtectedRoute>
            <Report />
          </ProtectedRoute>
        }
      />

      <Route path="/" element={<Navigate to={loggedIn ? "/dashboard" : "/login"} replace />} />
      <Route path="*" element={<Navigate to={loggedIn ? "/dashboard" : "/login"} replace />} />
    </Routes>
  );
}