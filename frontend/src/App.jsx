import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import NewInvention from "./pages/NewInvention";
import Analysis from "./pages/Analysis";
import History from "./pages/History";
import Report from "./pages/Report";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import WorkflowStudio from "./pages/WorkflowStudio";
import SearchCompare from "./pages/SearchCompare";
import PatentChatbot from "./components/chat/PatentChatbot";

function ProtectedRoute({ children }) {
  // Purge legacy hardcoded default user if left in browser localStorage
  if (localStorage.getItem("patent_user_name") === "Harshita") {
    localStorage.removeItem("patent_user_name");
    localStorage.removeItem("patent_user_email");
  }

  const loggedIn = localStorage.getItem("patent_logged_in") || window.location.search.includes("preview=true");

  if (!loggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  return (
    <>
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
          path="/compare"
          element={
            <ProtectedRoute>
              <SearchCompare />
            </ProtectedRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <Reports />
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

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />

        <Route path="/report" element={<Navigate to="/reports" replace />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>

      {/* Persistent Floating AI Assistant on right side bottom in Dashboard and all pages */}
      {!isLoginPage && <PatentChatbot />}
    </>
  );
}