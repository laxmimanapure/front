import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Loader2, Target, Flame, Bot, Users, CheckSquare, KanbanSquare, Sparkles, Award } from "lucide-react";
import Navbar from "./components/Navbar";
import DashboardPreview from "./components/DashboardPreview";
import Footer from "./components/Footer";
import AuthPage from "./components/AuthPage";
import DashboardLayout from "./components/Dashboard/DashboardLayout";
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

  return (
    <div className="bg-[#FAFAFA] min-h-screen relative overflow-x-hidden font-sans bg-noise">
      
      {/* Premium background mesh & blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1400px] h-[900px] -z-10 pointer-events-none overflow-hidden">
        {/* Soft background grid overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-60" />
        
        {/* Light floating blobs */}
        <div className="absolute top-[10%] left-[10%] w-[350px] h-[350px] bg-purple-200/25 rounded-full blur-[100px] animate-float-slow" />
        <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-cyan-200/20 rounded-full blur-[90px] animate-float" />
        <div className="absolute top-[40%] left-[30%] w-[400px] h-[400px] bg-pink-100/15 rounded-full blur-[120px] animate-float-fast" />
      </div>

      {/* Sticky Header */}
      <Navbar onNavigate={setView} currentView={view} user={user} onLogout={handleLogout} />

      {/* Main Content Render */}
      {view === "landing" ? (
        <>
          {/* Hero Section */}
          <section id="landing" className="relative pt-32 pb-20 max-w-7xl mx-auto px-6 z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              
              {/* Left Column: Title, description, CTAs, and Stats */}
              <div className="lg:col-span-6 text-left space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="space-y-6"
                >
                  {/* Top micro-badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-50 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900/40 rounded-full flex-wrap justify-center text-center">
                    <span className="text-[9.5px] xs:text-[11px] font-extrabold text-purple-700 dark:text-purple-400 uppercase tracking-widest">
                      AI + Accountability + Community
                    </span>
                  </div>

                  {/* Headline */}
                  <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-heading font-extrabold text-slate-900 dark:text-white leading-[1.1] tracking-tight">
                    Social Accountability <br />
                    <span className="bg-gradient-to-r from-purple-600 via-indigo-500 to-cyan-500 bg-clip-text text-transparent relative inline-block">
                      Powered by AI
                      {/* Decorative underline */}
                      <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-amber-400/80 rounded-full" />
                    </span>
                  </h1>

                  {/* Description */}
                  <p className="text-slate-500 dark:text-slate-400 text-[15.5px] md:text-[16px] font-medium leading-relaxed max-w-[530px]">
                    Create Pods, set goals, stay consistent, and achieve more together. GoalPod's AI keeps you motivated, focused, and accountable every step of the way.
                  </p>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
                  className="flex flex-wrap items-center gap-4"
                >
                  {user ? (
                    <button
                      onClick={handleGoToWorkspace}
                      className="group flex items-center gap-2 px-7 py-3.8 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl text-[14.5px] font-bold transition-all duration-300 shadow-md shadow-purple-500/10 hover:shadow-purple-500/20 hover:scale-[1.01] cursor-pointer"
                    >
                      Go to Workspace
                      <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  ) : (
                    <button
                      onClick={() => setView("register")}
                      className="group flex items-center gap-2 px-7 py-3.8 bg-purple-600 hover:bg-purple-750 text-white rounded-2xl text-[14.5px] font-bold transition-all duration-300 shadow-md shadow-purple-500/10 hover:shadow-purple-500/20 hover:scale-[1.01] cursor-pointer"
                    >
                      Start Your Journey
                      <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  )}

                </motion.div>

                {/* Compact Stats Row */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="flex flex-wrap items-center gap-6 pt-6 border-t border-slate-100 dark:border-slate-850/50"
                >
                  <div className="flex items-center gap-1.5 text-left">
                    <div className="w-2 h-2 rounded-full bg-purple-500" />
                    <div>
                      <span className="text-xl font-heading font-extrabold text-slate-900 dark:text-white block leading-none">100% Social</span>
                      <span className="text-[11px] text-slate-400 font-semibold mt-0.5 block">Shared Habit Pods</span>
                    </div>
                  </div>
                  <div className="w-[1.5px] h-6 bg-slate-200 dark:bg-slate-800 hidden sm:block" />
                  
                  <div className="flex items-center gap-1.5 text-left">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <div>
                      <span className="text-xl font-heading font-extrabold text-slate-900 dark:text-white block leading-none">AI Coach</span>
                      <span className="text-[11px] text-slate-400 font-semibold mt-0.5 block">Supportive Reflections</span>
                    </div>
                  </div>
                  <div className="w-[1.5px] h-6 bg-slate-200 dark:bg-slate-800 hidden sm:block" />

                  <div className="flex items-center gap-1.5 text-left">
                    <div className="w-2 h-2 rounded-full bg-amber-500" />
                    <div>
                      <span className="text-xl font-heading font-extrabold text-slate-900 dark:text-white block leading-none">Multi-Mode</span>
                      <span className="text-[11px] text-slate-400 font-semibold mt-0.5 block">Goals & Projects</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right Column: Centerpiece illustration + Floating cards widgets */}
              <div className="lg:col-span-6 relative flex items-center justify-center min-h-[460px]">
                
                {/* Background soft purple blob */}
                <div className="absolute w-[350px] h-[350px] rounded-full bg-purple-500/5 dark:bg-purple-950/20 -z-10 animate-pulse" />

                {/* Center 3D illustration image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="w-64 h-[330px] rounded-[2.8rem] overflow-hidden border border-purple-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-md relative z-10"
                >
                  <img 
                    src="/hero_center.jpg" 
                    alt="GoalPod illustration" 
                    className="w-full h-full object-cover filter brightness-[1.01]" 
                  />
                </motion.div>

                {/* Floating Widget 1: AI Coach (Top-Left) */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-[3%] -left-[5%] bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 p-3.5 rounded-2xl shadow-lg z-20 flex gap-2.5 items-start max-w-[190px] text-left"
                >
                  <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900/40 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                    <Bot className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider block">AI Coach</span>
                    <span className="text-[11px] font-medium text-slate-700 dark:text-slate-300 block mt-0.5 leading-normal">You're doing amazing! Keep the streak 🔥</span>
                  </div>
                </motion.div>

                {/* Floating Widget 2: Pod Members (Top-Right) */}
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                  className="absolute top-[5%] -right-[5%] bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 p-3.5 rounded-2xl shadow-lg z-20 space-y-1.5 text-left max-w-[160px]"
                >
                  <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider block">Pod Members</span>
                  <div className="flex -space-x-1.5 overflow-hidden">
                    {["JD", "AM", "KP", "TL"].map((name, i) => (
                      <div key={i} className="w-5.5 h-5.5 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-white dark:border-slate-900 flex items-center justify-center text-[7.5px] font-bold text-slate-650 dark:text-slate-400">{name}</div>
                    ))}
                    <div className="w-5.5 h-5.5 rounded-full bg-purple-50 dark:bg-purple-950/40 border-2 border-white dark:border-slate-900 flex items-center justify-center text-[7.5px] font-bold text-purple-650 dark:text-purple-450">+2</div>
                  </div>
                </motion.div>

                {/* Floating Widget 3: Weekly Progress (Center-Left) */}
                <motion.div
                  animate={{ x: [0, -4, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute bottom-[20%] -left-[12%] bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 p-3 rounded-2xl shadow-lg z-20 flex gap-3 items-center text-left"
                >
                  <div className="relative w-8 h-8 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="16" cy="16" r="13" className="stroke-slate-100 dark:stroke-slate-800" strokeWidth="2.5" fill="transparent" />
                      <circle cx="16" cy="16" r="13" className="stroke-purple-600" strokeWidth="2.5" fill="transparent" strokeDasharray="81.6" strokeDashoffset="22.8" strokeLinecap="round" />
                    </svg>
                    <span className="absolute text-[8.5px] font-extrabold text-slate-850 dark:text-white">72%</span>
                  </div>
                  <div>
                    <span className="text-[8.5px] font-extrabold text-slate-400 uppercase tracking-wider block">Weekly Progress</span>
                    <span className="text-[12px] font-extrabold text-slate-800 dark:text-white leading-none">72%</span>
                  </div>
                </motion.div>

                {/* Floating Widget 4: Streak (Center-Right) */}
                <motion.div
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                  className="absolute bottom-[35%] -right-[12%] bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 p-3 rounded-xl shadow-lg z-20 flex gap-2 items-center text-left"
                >
                  <Flame className="w-4 h-4 text-amber-500 shrink-0" />
                  <div>
                    <span className="text-[8.5px] font-extrabold text-slate-450 block uppercase">Streak</span>
                    <span className="text-[12px] font-extrabold text-slate-800 dark:text-white leading-none">12 Days</span>
                  </div>
                </motion.div>

                {/* Floating Widget 5: Next Goal (Bottom-Right) */}
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                  className="absolute bottom-[2%] -right-[8%] bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 p-3.5 rounded-2xl shadow-lg z-20 text-left max-w-[170px] space-y-1.5"
                >
                  <div className="flex items-center gap-1.5">
                    <Target className="w-4 h-4 text-rose-500" />
                    <span className="text-[11px] font-extrabold text-slate-800 dark:text-white">Next Goal</span>
                  </div>
                  <p className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-normal">Read 20 pages every day</p>
                  <span className="inline-block text-[8px] font-extrabold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded uppercase">In Progress</span>
                </motion.div>

                {/* Floating Widget 6: Consistency Bottom Message (Bottom-Left) */}
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute bottom-[5%] -left-[8%] bg-purple-650 text-white p-3 px-4.5 rounded-2xl shadow-lg z-20 text-left"
                >
                  <span className="text-[11px] font-bold block">Keep going, Laxmi!</span>
                  <span className="text-[9px] text-purple-200 block mt-0.5">Consistency is your superpower.</span>
                </motion.div>

              </div>
            </div>
          </section>

          {/* Core Features Section */}
          <section id="features" className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-60" />
            <div className="max-w-7xl mx-auto px-6 relative z-10">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-[11px] font-extrabold tracking-widest text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-3.5 py-1.5 rounded-full uppercase">
                  Core Features
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 dark:text-white mt-4 tracking-tight">
                  Everything you need to execute.
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Feature 1: Goal Mode */}
                <motion.div
                  id="goal-mode"
                  whileHover={{ y: -6, scale: 1.015, boxShadow: "0 10px 30px -10px rgba(124,58,237,0.12)" }}
                  className="p-6 rounded-[2rem] border border-slate-200/80 dark:border-slate-800 bg-[#FCF7F2]/30 dark:bg-slate-900/40 text-left flex flex-col justify-between min-h-[190px] transition-colors duration-300"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 flex items-center justify-center shadow-xs shrink-0">
                        <Users className="w-5 h-5 text-purple-650" />
                      </div>
                      <h3 className="text-[16px] font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
                        Goal Mode (Habits)
                      </h3>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed">
                      Build life-changing routines in 4-6 member Pods. View daily check-in logs and track consistency heatmaps.
                    </p>
                  </div>
                </motion.div>

                {/* Feature 2: Project Mode */}
                <motion.div
                  id="project-mode"
                  whileHover={{ y: -6, scale: 1.015, boxShadow: "0 10px 30px -10px rgba(99,102,241,0.12)" }}
                  className="p-6 rounded-[2rem] border border-slate-200/80 dark:border-slate-800 bg-[#F0F6FF]/30 dark:bg-slate-900/40 text-left flex flex-col justify-between min-h-[190px] transition-colors duration-300"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 flex items-center justify-center shadow-xs shrink-0">
                        <KanbanSquare className="w-5 h-5 text-indigo-500" />
                      </div>
                      <h3 className="text-[16px] font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
                        Project Mode (Sprints)
                      </h3>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed">
                      Manage development sprints, assign peer tasks, and coordinate work items on a visual Kanban pipeline.
                    </p>
                  </div>
                </motion.div>

                {/* Feature 3: AI Task Breakdown */}
                <motion.div
                  whileHover={{ y: -6, scale: 1.015, boxShadow: "0 10px 30px -10px rgba(6,182,212,0.12)" }}
                  className="p-6 rounded-[2rem] border border-slate-200/80 dark:border-slate-800 bg-[#ECFDF5]/30 dark:bg-slate-900/40 text-left flex flex-col justify-between min-h-[190px] transition-colors duration-300"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 flex items-center justify-center shadow-xs shrink-0">
                        <Sparkles className="w-5 h-5 text-cyan-500" />
                      </div>
                      <h3 className="text-[16px] font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
                        AI Task Breakdown
                      </h3>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed">
                      Describe your objective and let Gemini deconstruct it into a sequenced, estimated subtask checklist instantly.
                    </p>
                  </div>
                </motion.div>

                {/* Feature 4: AI Coach Chat */}
                <motion.div
                  id="ai-coach"
                  whileHover={{ y: -6, scale: 1.015, boxShadow: "0 10px 30px -10px rgba(16,185,129,0.12)" }}
                  className="p-6 rounded-[2rem] border border-slate-200/80 dark:border-slate-800 bg-[#FFF7ED]/30 dark:bg-slate-900/40 text-left flex flex-col justify-between min-h-[190px] transition-colors duration-300"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 flex items-center justify-center shadow-xs shrink-0">
                        <Bot className="w-5 h-5 text-emerald-500" />
                      </div>
                      <h3 className="text-[16px] font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
                        AI Coach Chat
                      </h3>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed">
                      Sync daily standups, review automated consistency summaries, and chat with a dedicated AI Coach.
                    </p>
                  </div>
                </motion.div>

                {/* Feature 5: Gamified XP Tiers */}
                <motion.div
                  whileHover={{ y: -6, scale: 1.015, boxShadow: "0 10px 30px -10px rgba(245,158,11,0.12)" }}
                  className="p-6 rounded-[2rem] border border-slate-200/80 dark:border-slate-800 bg-[#FFF1F2]/30 dark:bg-slate-900/40 text-left flex flex-col justify-between min-h-[190px] transition-colors duration-300 md:col-span-2 lg:col-span-1"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 flex items-center justify-center shadow-xs shrink-0">
                        <Award className="w-5 h-5 text-amber-500" />
                      </div>
                      <h3 className="text-[16px] font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
                        Gamified XP & Leaderboards
                      </h3>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed">
                      Accumulate experience points for checking in, maintain streaks, and climb friendly pod leaderboards.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* How It Works Section */}
          <section id="how-it-works" className="py-24 bg-slate-50/40 dark:bg-slate-950 relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-60" />
            <div className="max-w-7xl mx-auto px-6 relative z-10">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-[11px] font-extrabold tracking-widest text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-3.5 py-1.5 rounded-full uppercase">
                  How It Works
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 dark:text-white mt-4 tracking-tight">
                  Six simple steps to momentum.
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Step 1 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="p-5 rounded-[2rem] border border-slate-200/60 dark:border-slate-850 bg-white dark:bg-slate-900 flex flex-col justify-between min-h-[350px] text-left hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="space-y-4">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono text-[13px] font-extrabold text-purple-600 bg-purple-50 dark:bg-purple-950/60">
                      01
                    </span>
                    <h3 className="text-[16.5px] font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
                      Form Your Pod
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed">
                      Invite friends or team members to establish your private, collaborative accountability circle.
                    </p>
                  </div>
                  <div className="h-32 w-full overflow-hidden rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 mt-5">
                    <img src="/why_social.jpg" alt="Form Your Pod" className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-500" />
                  </div>
                </motion.div>

                {/* Step 2 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className="p-5 rounded-[2rem] border border-slate-200/60 dark:border-slate-850 bg-white dark:bg-slate-900 flex flex-col justify-between min-h-[350px] text-left hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="space-y-4">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono text-[13px] font-extrabold text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60">
                      02
                    </span>
                    <h3 className="text-[16.5px] font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
                      Choose Your Workspace
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed">
                      Pick between Goal Mode for daily habits and streaks, or Project Mode for developer sprint tasks.
                    </p>
                  </div>
                  <div className="h-32 w-full overflow-hidden rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 mt-5">
                    <img src="/why_clipboard.jpg" alt="Choose Your Workspace" className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-500" />
                  </div>
                </motion.div>

                {/* Step 3 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="p-5 rounded-[2rem] border border-slate-200/60 dark:border-slate-850 bg-white dark:bg-slate-900 flex flex-col justify-between min-h-[350px] text-left hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="space-y-4">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono text-[13px] font-extrabold text-cyan-600 bg-cyan-50 dark:bg-cyan-950/60">
                      03
                    </span>
                    <h3 className="text-[16.5px] font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
                      Draft Checklist Items
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed">
                      Create custom habit parameters and schedule recurring targets to track consistency over time.
                    </p>
                  </div>
                  <div className="h-32 w-full overflow-hidden rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 mt-5">
                    <img src="/hero_calendar.jpg" alt="Draft Checklist Items" className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-500" />
                  </div>
                </motion.div>

                {/* Step 4 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="p-5 rounded-[2rem] border border-slate-200/60 dark:border-slate-850 bg-white dark:bg-slate-900 flex flex-col justify-between min-h-[350px] text-left hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="space-y-4">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono text-[13px] font-extrabold text-pink-600 bg-pink-50 dark:bg-pink-950/60">
                      04
                    </span>
                    <h3 className="text-[16.5px] font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
                      Generate Sprints via AI
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed">
                      Provide a prompt and let Gemini deconstruct it into estimated, assigned task checklists in Project Mode.
                    </p>
                  </div>
                  <div className="h-32 w-full overflow-hidden rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 mt-5">
                    <img src="/why_ai.jpg" alt="Generate Sprints via AI" className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-500" />
                  </div>
                </motion.div>

                {/* Step 5 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="p-5 rounded-[2rem] border border-slate-200/60 dark:border-slate-850 bg-white dark:bg-slate-900 flex flex-col justify-between min-h-[350px] text-left hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="space-y-4">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono text-[13px] font-extrabold text-emerald-650 bg-emerald-50 dark:bg-emerald-950/60">
                      05
                    </span>
                    <h3 className="text-[16.5px] font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
                      Log Work & Daily Standups
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed">
                      Toggle checklist items daily, sync standup metrics, and update Kanban card states collaboratively.
                    </p>
                  </div>
                  <div className="h-32 w-full overflow-hidden rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 mt-5">
                    <img src="/hero_phone.jpg" alt="Log Work & Daily Standups" className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-500" />
                  </div>
                </motion.div>

                {/* Step 6 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.25 }}
                  className="p-5 rounded-[2rem] border border-slate-200/60 dark:border-slate-850 bg-white dark:bg-slate-900 flex flex-col justify-between min-h-[350px] text-left hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="space-y-4">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono text-[13px] font-extrabold text-amber-650 bg-amber-50 dark:bg-amber-950/60">
                      06
                    </span>
                    <h3 className="text-[16.5px] font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
                      Earn XP & Climb Pod Ranks
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed">
                      Accumulate experience points for check-ins, keep daily streaks intact, and rank on leaderboards.
                    </p>
                  </div>
                  <div className="h-32 w-full overflow-hidden rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 mt-5">
                    <img src="/why_trophy.jpg" alt="Earn XP & Climb Pod Ranks" className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-500" />
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Product Preview Section */}
          <section id="product-preview" className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-6 text-center">
              <span className="text-[11px] font-extrabold tracking-widest text-purple-650 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-3.5 py-1.5 rounded-full uppercase">
                Product Preview
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 dark:text-white mt-4 mb-12 tracking-tight">
                Designed to make progress clear.
              </h2>
              <div className="border border-slate-200/60 dark:border-slate-800 rounded-[2.5rem] bg-slate-50/50 dark:bg-slate-900/40 shadow-lg p-3 md:p-6 overflow-hidden">
                <DashboardPreview />
              </div>
            </div>
          </section>

          {/* Final CTA Section */}
          <section className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-slate-950">
            <div className="absolute inset-0 bg-grid-pattern opacity-60" />
            <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <span className="text-[11px] font-extrabold tracking-widest text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-3.5 py-1.5 rounded-full uppercase">
                  Ready to stay accountable?
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight max-w-2xl mx-auto leading-tight">
                  Build better habits together with GoalPod.
                </h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center justify-center gap-4 flex-wrap"
              >
                {user ? (
                  <button
                    onClick={handleGoToWorkspace}
                    className="group flex items-center gap-2 px-7 py-3.5 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl text-[14.5px] font-bold transition-all duration-300 shadow-md shadow-purple-500/10 hover:shadow-purple-500/20 hover:scale-[1.01] cursor-pointer border-0"
                  >
                    Go to Workspace
                    <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                ) : (
                  <button
                    onClick={() => setView("register")}
                    className="group flex items-center gap-2 px-7 py-3.5 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl text-[14.5px] font-bold transition-all duration-300 shadow-md shadow-purple-500/10 hover:shadow-purple-500/20 hover:scale-[1.01] cursor-pointer border-0"
                  >
                    Get Started
                    <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                )}
              </motion.div>
            </div>
          </section>
        </>
      ) : (
        <AuthPage 
          initialMode={view} 
          onNavigate={setView} 
          onAuthSuccess={(usr) => {
            setUser(usr);
            setView("dashboard");
          }} 
        />
      )}

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default App;
