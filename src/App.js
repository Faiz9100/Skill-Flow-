import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import { useEffect } from "react";
import { Toaster } from "sonner";



import { LandingPage } from "./pages/LandingPage";
import { LoginPage } from "./pages/LoginPage";
import { DashboardPage } from "./pages/DashboardPage";
import { LearningPage } from "./pages/LearningPage";
import { InternshipsPage } from "./pages/InternshipsPage";
import { CareerTrajectoryPage } from "./pages/CareerTrajectoryPage";
import { SettingsPage } from "./pages/SettingsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { VideoCallPage } from "./pages/VideoCallPage";
import { MentorDashboardPage } from "./pages/MentorDashboardPage";

import { ThemeProvider } from "./context/ThemeContext";

/* ------------------ Protected Route ------------------ */
function ProtectedRoute({ children }) {
  const user = localStorage.getItem("user");

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}



/* ------------------ App ------------------ */
export default function App() {

  return (
    <ThemeProvider>
      <Router>
        <Toaster position="top-center" />

        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/learning"
            element={
              <ProtectedRoute>
                <LearningPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/mentor-dashboard"
            element={
              <ProtectedRoute>
                <MentorDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/video-call"
            element={
              <ProtectedRoute>
                <VideoCallPage />
              </ProtectedRoute>
            }
          />

          {/* Public Routes */}
          <Route path="/internships" element={<InternshipsPage />} />
          <Route path="/career-path" element={<CareerTrajectoryPage />} />
        </Routes>
      </Router>
    </ThemeProvider>

  );
}
