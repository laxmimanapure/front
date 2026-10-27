import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Loader2, Target } from "lucide-react";
import AuthPage from "./components/AuthPage";
import DashboardLayout from "./components/Dashboard/DashboardLayout";
import LandingPage from "./components/landing/LandingPage";
import { authService } from "./services/auth";
import type { UserProfile } from "./services/auth";
import { GoalPodProvider } from "./context/GoalPodContext";

function App() {
  const [view, setView] = useState<"landing" | "login" | "register" | "dashboard">("landing");
  const [user, setUser] = useState<UserProfile | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);

  // Auto-load JWT session on mount
  useEffect(() => {
    const checkToken = async () => {
      try {
        // Parse token from query string (OAuth redirect callback)
        const params = new URLSearchParams(window.location.search);
        const urlToken = params.get("token");
        if (urlToken) {
          authService.setToken(urlToken);
          window.history.replaceState({}, document.title, window.location.pathname);
        }

        const token = authService.getToken();
        if (token) {
          const profile = await authService.getMe();
          setUser(profile);
          setView("dashboard");
        }
      } catch (err) {
        console.error("Session restore failed", err);
      } finally {
        setCheckingSession(false);
      }
    };
    checkToken();
  }, []);

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    setView("landing");
  };

  const handleGoToWorkspace = () => {
    setView("dashboard");
  };

  // Show a premium loading screen while checking session
  if (checkingSession) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex flex-col items-center justify-center relative bg-noise">
        <div className="absolute inset-0 bg-grid-pattern opacity-60" />
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 to-cyan-400 flex items-center justify-center text-white shadow-xl shadow-purple-500/20 mb-4"
        >
          <Target className="w-8 h-8 text-white" />
        </motion.div>
        <div className="flex items-center gap-2 text-slate-500 font-medium text-[14px]">
          <Loader2 className="w-4 h-4 animate-spin text-purple-600" />
          <span>Restoring GoalPod session...</span>
        </div>
      </div>
    );
  }

  // Render Fullscreen Dashboard (No landing header/footer)
  if (view === "dashboard") {
    return (
      <GoalPodProvider user={user}>
        <DashboardLayout user={user} onLogout={handleLogout} />
      </GoalPodProvider>
    );
  }

  // Render Redesigned Landing Page ("THE THREAD")
  if (view === "landing") {
    return (
      <LandingPage
        user={user}
        onNavigate={setView}
        onGoToWorkspace={handleGoToWorkspace}
        onLogout={handleLogout}
      />
    );
  }

  // Render Login / Register Auth Flow
  return (
    <AuthPage
      initialMode={view}
      onNavigate={setView}
      onAuthSuccess={(usr) => {
        setUser(usr);
        setView("dashboard");
      }}
    />
  );
}

export default App;
