import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Target, Home, Compass, TrendingUp, Bell, Settings, LogOut, 
  Search, Menu, X, Folder, Calendar, Trophy, Bot, Plus, Sparkles
} from "lucide-react";
import type { UserProfile } from "../../services/auth";
import { useGoalPod } from "../../context/GoalPodContext";
import GoalDashboard from "./GoalDashboard";
import ProjectDashboard from "./ProjectDashboard";
import KanbanBoard from "./KanbanBoard";
import AITools from "./AITools";

import AnalyticsView from "./AnalyticsView";
import LeaderboardView from "./LeaderboardView";
import CalendarView from "./CalendarView";
import SettingsView from "./SettingsView";
import NotificationsPanel from "./NotificationsPanel";
import { CheckInModal, CreatePodModal, JoinPodModal, CreateProjectModal, JoinProjectModal, CreateGoalModal } from "./Modals";

interface DashboardLayoutProps {
  user: UserProfile | null;
  onLogout: () => void;
}

export default function DashboardLayout({ onLogout }: DashboardLayoutProps) {
  const { 
    mode, 
    setMode, 
    user, 
    xp, 
    level, 
    notifications
  } = useGoalPod();

  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [isSidebarMobileOpen, setIsSidebarMobileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Modal toggles
  const [isCheckInOpen, setIsCheckInOpen] = useState(false);
  const [selectedGoalIdToCheckIn, setSelectedGoalIdToCheckIn] = useState<string | null>(null);
  const [isCreatePodOpen, setIsCreatePodOpen] = useState(false);
  const [isJoinPodOpen, setIsJoinPodOpen] = useState(false);
  const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false);
  const [isJoinProjectOpen, setIsJoinProjectOpen] = useState(false);
  const [isCreateGoalOpen, setIsCreateGoalOpen] = useState(false);

  // Sidebar items by mode
  const goalSidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: <Home className="w-4.5 h-4.5" /> },
    { id: "calendar", label: "Calendar", icon: <Calendar className="w-4.5 h-4.5" /> },
    { id: "analytics", label: "Analytics", icon: <TrendingUp className="w-4.5 h-4.5" /> },
    { id: "leaderboard", label: "Leaderboard", icon: <Trophy className="w-4.5 h-4.5" /> },
    { id: "settings", label: "Settings", icon: <Settings className="w-4.5 h-4.5" /> },
  ];

  const projectSidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: <Home className="w-4.5 h-4.5" /> },
    { id: "kanban", label: "Kanban Board", icon: <Compass className="w-4.5 h-4.5" /> },
    { id: "ai_pm", label: "AI Project Tools", icon: <Bot className="w-4.5 h-4.5" /> },
    { id: "analytics", label: "Analytics", icon: <TrendingUp className="w-4.5 h-4.5" /> },
    { id: "leaderboard", label: "Leaderboard", icon: <Trophy className="w-4.5 h-4.5" /> },
    { id: "settings", label: "Settings", icon: <Settings className="w-4.5 h-4.5" /> },
  ];

  const sidebarItems = mode === "goal" ? goalSidebarItems : projectSidebarItems;

  const renderActiveView = () => {
    switch (activeTab) {
      case "dashboard":
        return mode === "goal" 
          ? <GoalDashboard 
              onOpenCheckIn={(goalId) => {
                setSelectedGoalIdToCheckIn(goalId || null);
                setIsCheckInOpen(true);
              }} 
              onOpenCreateGoal={() => setIsCreateGoalOpen(true)} 
              onOpenCreatePod={() => setIsCreatePodOpen(true)} 
              onOpenJoinPod={() => setIsJoinPodOpen(true)} 
            /> 
          : <ProjectDashboard 
              onOpenCreateProject={() => setIsCreateProjectOpen(true)} 
              onOpenJoinProject={() => setIsJoinProjectOpen(true)} 
            />;
      case "calendar":
        return <CalendarView />;
      case "kanban":
        return <KanbanBoard />;
      case "ai_pm":
        return <AITools />;
      case "analytics":
        return <AnalyticsView />;
      case "leaderboard":
        return <LeaderboardView />;
      case "settings":
        return <SettingsView onLogout={onLogout} />;
      default:
        return <div className="text-center py-12">Page not found</div>;
    }
  };

  const handleModeSwitch = (newMode: "goal" | "project") => {
    setMode(newMode);
    setActiveTab("dashboard"); // reset to dashboard view on switch
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex transition-colors duration-300 relative overflow-hidden">
      {/* Subtle large background wallpaper */}
      <div 
        className="absolute inset-0 bg-no-repeat bg-cover bg-center opacity-[0.16] dark:opacity-[0.07] pointer-events-none z-0 select-none"
        style={{ backgroundImage: "url('/dashboard_wallpaper.png')" }}
      />
      
      {/* 1. Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-[#FEF6F1] dark:bg-slate-900 border-r border-[#F7E6E4] dark:border-slate-800 flex-col justify-between fixed top-0 bottom-0 left-0 z-30">
        <div>
          {/* Logo */}
          <div className="p-6 border-b border-[#F7E6E4] dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8.5 h-8.5 rounded-xl bg-[#2D294C] flex items-center justify-center text-white shadow-sm hover:scale-105 transition-transform duration-300">
                <Target className="w-4.5 h-4.5 text-white" />
              </div>
              <div className="text-left">
                <span className="font-heading font-extrabold text-[18px] text-[#2D294C] dark:text-white block leading-none tracking-tight">
                  GoalPod
                </span>
                <span className="text-[8.5px] text-[#9A7F84] font-bold uppercase tracking-widest block mt-1.5 font-sans">SOCIAL AI COACH</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-[13.5px] font-bold transition-all relative cursor-pointer border-0 bg-transparent font-sans ${
                  activeTab === item.id
                    ? mode === "goal" ? "text-rose-600 dark:text-rose-400" : "text-cyan-600 dark:text-cyan-400"
                    : "text-[#6F6875] dark:text-slate-400 hover:text-[#2D294C] dark:hover:text-slate-205"
                }`}
              >
                {activeTab === item.id && (
                  <motion.div
                    layoutId="activeSidebarPill"
                    className={`absolute inset-0 rounded-xl border -z-10 ${
                      mode === "goal" 
                        ? "bg-[#F7E6E4]/50 dark:bg-purple-950/30 border-[#F7E6E4]/70 dark:border-purple-900/50" 
                        : "bg-cyan-50/70 dark:bg-cyan-950/30 border-cyan-100/50 dark:border-cyan-900/50"
                    }`}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <div className="flex items-center gap-3">
                  {item.icon}
                  {item.label}
                </div>
                {activeTab === item.id && <Sparkles className="w-3.5 h-3.5 text-rose-500 shrink-0 animate-pulse" />}
              </button>
            ))}
          </nav>
          
          {mode === "goal" ? (
            <div className="px-4 py-2">
              <button
                onClick={() => setIsCreatePodOpen(true)}
                className="w-full flex items-center justify-center gap-1.5 py-3 bg-[#2D294C] hover:bg-[#231F3C] text-white rounded-2xl text-[12.5px] font-bold transition-all hover:scale-[1.01] shadow-xs border-0 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-white" /> Create Goal Pod
              </button>
            </div>
          ) : (
            <div className="px-4 py-2">
              <button
                onClick={() => setIsCreateProjectOpen(true)}
                className="w-full flex items-center justify-center gap-1.5 py-3 bg-cyan-650 hover:bg-cyan-700 text-white rounded-2xl text-[12.5px] font-bold transition-all hover:scale-[1.01] shadow-xs border-0 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-white" /> Create Project
              </button>
            </div>
          )}
        </div>

        {/* Profile Block at Bottom */}
        <div className="p-4 border-t border-[#F7E6E4] dark:border-slate-800 space-y-3">
          <div className="flex items-center gap-3">
            <div className={`w-9.5 h-9.5 rounded-full flex items-center justify-center font-bold text-[13px] border shrink-0 ${
              mode === "goal" ? "bg-[#F7E6E4] text-[#2D294C] border-[#D8CDDA]" : "bg-cyan-100 text-cyan-600 border-cyan-200"
            }`}>
              {user?.name ? user.name[0].toUpperCase() : "U"}
            </div>
            <div className="flex-1 truncate text-left font-sans">
              <span className="text-[13.5px] font-bold text-[#2D294C] dark:text-slate-200 block truncate leading-none">{user?.name || "User Name"}</span>
              <span className="text-[9.5px] text-[#9A7F84] block font-mono mt-1 font-bold">Lvl {level} · {xp} XP</span>
              <div className="w-full bg-[#F7E6E4]/50 dark:bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden border border-[#F7E6E4]/20">
                <motion.div 
                  className="bg-[#CEB5C3] h-full rounded-full" 
                  style={{ width: `${(xp % 1000) / 10}%` }}
                  initial={{ width: 0 }}
                  animate={{ width: `${(xp % 1000) / 10}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-transparent hover:bg-rose-50/40 dark:hover:bg-rose-950/40 text-[#6F6875] hover:text-rose-600 border border-[#CEB5C3] dark:border-slate-800 hover:border-rose-200 dark:hover:border-rose-900 rounded-2xl text-[12.5px] font-bold transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* 2. Mobile Sidebar Overlay Drawer */}
      <AnimatePresence>
        {isSidebarMobileOpen && (
          <div className="fixed inset-0 z-45 flex hidden md:flex lg:hidden">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/30 dark:bg-slate-950/50 backdrop-blur-xs" 
              onClick={() => setIsSidebarMobileOpen(false)} 
            />
            
            <motion.aside 
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}              className="w-64 bg-[#FEF6F1] dark:bg-slate-900 border-r border-[#F7E6E4] dark:border-slate-800 flex flex-col justify-between z-50 relative p-6"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#F7E6E4] dark:border-slate-800">
                  <span className="font-heading font-extrabold text-lg text-[#2D294C] dark:text-white">GoalPod</span>
                  <button onClick={() => setIsSidebarMobileOpen(false)} className="p-1 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg">
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                </div>

                <nav className="mt-6 space-y-1.5 font-sans">
                  {sidebarItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => { setActiveTab(item.id); setIsSidebarMobileOpen(false); }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] font-bold transition-all relative cursor-pointer border-0 bg-transparent ${
                        activeTab === item.id
                          ? mode === "goal" ? "text-rose-600 bg-[#F7E6E4]/50" : "text-cyan-600 bg-cyan-50"
                          : "text-[#6F6875] hover:text-[#2D294C]"
                      }`}
                    >
                      {item.icon}
                      {item.label}
                    </button>
                  ))}
                </nav>
                
                {mode === "goal" ? (
                  <div className="py-3">
                    <button
                      onClick={() => { setIsCreatePodOpen(true); setIsSidebarMobileOpen(false); }}
                      className="w-full flex items-center justify-center gap-1.5 py-3 bg-[#2D294C] hover:bg-[#231F3C] text-white rounded-2xl text-[12.5px] font-bold transition-all shadow-sm border-0 cursor-pointer animate-none"
                    >
                      <Plus className="w-4 h-4 text-white" /> Create Goal Pod
                    </button>
                  </div>
                ) : (
                  <div className="py-3">
                    <button
                      onClick={() => { setIsCreateProjectOpen(true); setIsSidebarMobileOpen(false); }}
                      className="w-full flex items-center justify-center gap-1.5 py-3 bg-cyan-650 hover:bg-cyan-700 text-white rounded-2xl text-[12.5px] font-bold transition-all shadow-sm border-0 cursor-pointer animate-none"
                    >
                      <Plus className="w-4 h-4 text-white" /> Create Project
                    </button>
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-[#F7E6E4] dark:border-slate-800 space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className={`w-8.5 h-8.5 rounded-full flex items-center justify-center font-bold text-[12px] ${
                    mode === "goal" ? "bg-[#F7E6E4] text-[#2D294C]" : "bg-cyan-100 text-cyan-600"
                  }`}>
                    {user?.name ? user.name[0].toUpperCase() : "U"}
                  </div>
                  <div className="font-sans text-left">
                    <span className="text-[13px] font-bold text-[#2D294C] dark:text-slate-205 block leading-none">{user?.name}</span>
                    <span className="text-[9.5px] text-[#9A7F84] block font-mono mt-1 font-bold">Lvl {level} · {xp} XP</span>
                  </div>
                </div>
                <button
                  onClick={onLogout}
                  className="w-full flex items-center justify-center gap-2 py-2.5 border border-[#CEB5C3] dark:border-slate-800 rounded-2xl text-[12.5px] font-bold text-[#6F6875] hover:text-rose-600 hover:bg-rose-50/40 cursor-pointer bg-transparent"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Main Body */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen min-w-0">
        
        {/* Top Header navbar */}
        <header className="sticky top-0 bg-[#FEF6F1]/85 dark:bg-slate-950/80 backdrop-blur-md border-b border-[#F7E6E4] dark:border-slate-900/40 z-20 py-3 px-2 xs:px-4 sm:px-6 md:px-8 flex items-center justify-between">
          
          {/* Mode Switcher Gate */}
          <div className="flex items-center gap-1 sm:gap-4">
            <button 
              onClick={() => setIsSidebarMobileOpen(true)}
              className="hidden md:block lg:hidden p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
 
            {/* HIGHLY VISIBLE Switcher Segmented Control */}
            <div className="bg-[#F7E6E4]/40 dark:bg-slate-900 p-1 rounded-2xl flex border border-[#F7E6E4] dark:border-slate-800 relative z-0">
              <button
                onClick={() => handleModeSwitch("goal")}
                className={`px-3 py-1.8 text-[11px] xs:text-[12px] font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 relative z-10 ${
                  mode === "goal" 
                    ? "bg-[#2D294C] text-white shadow-sm" 
                    : "text-[#6F6875] hover:text-[#2D294C]"
                }`}
              >
                <Target className="w-3.5 h-3.5" />
                <span className="hidden min-[360px]:inline">Goal<span className="hidden sm:inline"> Mode</span></span>
              </button>
              <button
                onClick={() => handleModeSwitch("project")}
                className={`px-3 py-1.8 text-[11px] xs:text-[12px] font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 relative z-10 ${
                  mode === "project" 
                    ? "bg-[#2D294C] text-white shadow-sm" 
                    : "text-[#6F6875] hover:text-[#2D294C]"
                }`}
              >
                <Folder className="w-3.5 h-3.5" />
                <span className="hidden min-[360px]:inline">Project<span className="hidden sm:inline"> Mode</span></span>
              </button>
            </div>
          </div>
 
          <div className="flex items-center gap-1.5 sm:gap-4">
            {/* Topbar Search */}
            <div className="relative hidden sm:block">
              <Search className="absolute left-3.5 top-3.0 w-4.5 h-4.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search workspaces..."
                className="bg-[#FCF7F2] dark:bg-slate-900 border border-[#F7E6E4] dark:border-slate-800 rounded-2xl py-2 pl-9.5 pr-4 text-[12.5px] focus:outline-none focus:border-purple-500 dark:text-white w-48 focus:w-60 transition-all duration-300 shadow-xs"
              />
            </div>
            
            {/* Notification alert icon */}
            <button 
              onClick={() => setIsNotificationsOpen(true)}
              className="p-2.5 bg-[#FCF7F2] dark:bg-slate-900 border border-[#F7E6E4] dark:border-slate-800 rounded-2xl text-[#2D294C] hover:text-rose-600 transition-colors shadow-xs relative cursor-pointer"
            >
              <Bell className="w-4.5 h-4.5" />
              {notifications.some(n => !n.isRead) && (
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
              )}
            </button>
 
            {/* Profile Avatar indicator */}
            <button 
              onClick={() => setActiveTab("settings")}
              className={`w-9 h-9 rounded-2xl flex items-center justify-center font-bold text-[13px] border shadow-xs cursor-pointer ${
                mode === "goal" ? "bg-[#F7E6E4] text-[#2D294C] border-[#D8CDDA]" : "bg-cyan-150 text-cyan-705 border-cyan-205"
              }`}
            >
              {user?.name ? user.name[0].toUpperCase() : "U"}
            </button>
          </div>
        </header>

        {/* 4. Page Content Slot */}
        <main className="flex-1 p-3 xs:p-5 sm:p-6 md:p-8 max-w-7xl w-full mx-auto pb-24 md:pb-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${mode}-${activeTab}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {renderActiveView()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Global Panels / Modals */}
      <AnimatePresence>
        {isNotificationsOpen && (
          <NotificationsPanel onClose={() => setIsNotificationsOpen(false)} />
        )}
        {isCheckInOpen && (
          <CheckInModal 
            onClose={() => {
              setIsCheckInOpen(false);
              setSelectedGoalIdToCheckIn(null);
            }} 
            initialGoalId={selectedGoalIdToCheckIn || undefined}
          />
        )}
        {isCreatePodOpen && (
          <CreatePodModal onClose={() => setIsCreatePodOpen(false)} onCreate={() => {}} />
        )}
        {isJoinPodOpen && (
          <JoinPodModal onClose={() => setIsJoinPodOpen(false)} onJoin={() => {}} />
        )}
        {isCreateProjectOpen && (
          <CreateProjectModal onClose={() => setIsCreateProjectOpen(false)} onCreate={() => {}} />
        )}
        {isJoinProjectOpen && (
          <JoinProjectModal onClose={() => setIsJoinProjectOpen(false)} onJoin={() => {}} />
        )}
        {isCreateGoalOpen && (
          <CreateGoalModal onClose={() => setIsCreateGoalOpen(false)} />
        )}
      </AnimatePresence>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#FEF6F1]/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-[#F7E6E4] dark:border-slate-800 z-40 pb-safe shadow-[0_-4px_20px_-4px_rgba(0,0,0,0.08)]">
        <div className="flex justify-around items-center h-16 px-2">
          {sidebarItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-center cursor-pointer border-0 bg-transparent transition-all duration-200 ${
                  isActive
                    ? mode === "goal" ? "text-rose-600 dark:text-rose-400" : "text-cyan-600 dark:text-cyan-400"
                    : "text-[#6F6875] dark:text-slate-400"
                }`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                  isActive 
                    ? mode === "goal" ? "bg-[#F7E6E4]/70 dark:bg-rose-950/40" : "bg-cyan-50 dark:bg-cyan-950/40" 
                    : "hover:bg-slate-100/50 dark:hover:bg-slate-800/40"
                }`}>
                  {item.icon}
                </div>
                <span className="text-[9px] tracking-tight mt-0.5 font-bold font-sans">
                  {item.label === "Kanban Board" ? "Kanban" : item.label === "AI Project Tools" ? "AI Tools" : item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}
