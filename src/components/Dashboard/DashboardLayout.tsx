import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Target, Home, Compass, TrendingUp, Bell, Settings, LogOut, 
  Search, Menu, X, Folder, Calendar, Trophy, Bot, Plus
} from "lucide-react";
import type { UserProfile } from "../../services/auth";
import { useGoalPod } from "../../context/GoalPodContext";
import "../../styles/gp-tokens.css";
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

  const isGoal = mode === "goal";

  return (
    <div className="min-h-screen flex transition-colors duration-300 relative overflow-hidden gp-goal-mode bg-[#F4F0E4] text-[#12251C]">
      {/* 1. Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col justify-between fixed top-0 bottom-0 left-0 z-30 bg-[#1F4A38] border-r border-[#17382B] text-[#F4F0E4]">
        <div>
          {/* Logo */}
          <div className="p-6 flex items-center justify-between border-b border-white/15">
            <div className="flex items-center gap-2.5">
              <div className="w-8.5 h-8.5 rounded-full flex items-center justify-center shadow-sm hover:scale-105 transition-transform duration-300 bg-[#F4F0E4] border-2 border-[#F2C230] text-[#1F4A38]">
                <Target className="w-4.5 h-4.5" />
              </div>
              <div className="text-left">
                <span className="font-serif font-extrabold text-[19px] block leading-none tracking-tight text-[#F4F0E4]">
                  GoalPod
                </span>
                <span className="text-[8.5px] font-bold uppercase tracking-widest block mt-1.5 font-sans text-[#F4F0E4]/70">
                  SOCIAL AI COACH
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            {sidebarItems.map((item) => {
              const isActive = activeTab === item.id;
              const itemClass = `w-full flex items-center justify-between px-4 py-3 text-[13.5px] font-bold transition-all relative cursor-pointer border-0 bg-transparent font-sans ${
                isActive
                  ? "text-[#F4F0E4]"
                  : "text-[#F4F0E4]/80 hover:text-[#F4F0E4] hover:bg-white/10 rounded-xl"
              }`;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={itemClass}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeSidebarPill"
                      className="absolute inset-0 -z-10 bg-white/12 border-l-[3px] border-[#F2C230] rounded-r-xl rounded-l-none"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <div className="flex items-center gap-3">
                    {item.icon}
                    {item.label}
                  </div>
                </button>
              );
            })}
          </nav>
          
          {isGoal ? (
            <div className="px-4 py-2">
              <button
                onClick={() => setIsCreatePodOpen(true)}
                className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-[#F4F0E4] hover:bg-white text-[#1F4A38] rounded-full text-[12.5px] font-bold transition-all hover:scale-[1.02] shadow-sm border-0 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[#1F4A38]" /> Create goal pod
              </button>
            </div>
          ) : (
            <div className="px-4 py-2">
              <button
                onClick={() => setIsCreateProjectOpen(true)}
                className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-[#F4F0E4] hover:bg-white text-[#1F4A38] rounded-full text-[12.5px] font-bold transition-all hover:scale-[1.02] shadow-sm border-0 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[#1F4A38]" /> Create Project
              </button>
            </div>
          )}
        </div>

        {/* Profile Block at Bottom */}
        <div className="p-4 space-y-3 border-t border-white/15">
          <div className="flex items-center gap-3">
            <div className="w-9.5 h-9.5 rounded-full flex items-center justify-center font-bold text-[13px] border border-transparent shrink-0 bg-[#F4F0E4] text-[#1F4A38]">
              {user?.name ? user.name[0].toUpperCase() : "U"}
            </div>
            <div className="flex-1 truncate text-left font-sans">
              <span className="text-[13.5px] font-bold block truncate leading-none text-[#F4F0E4]">
                {user?.name || "User Name"}
              </span>
              <span className="text-[10px] block font-sans mt-1 font-bold text-[#F2C230]">
                Lvl {level} · {xp} XP
              </span>
              <div className="w-full h-1.5 rounded-full mt-1.5 overflow-hidden border bg-white/20 border-transparent">
                <motion.div 
                  className="h-full rounded-full bg-[#F2C230]" 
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
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-2xl text-[12.5px] font-bold transition-all cursor-pointer bg-transparent hover:bg-white/10 text-[#F4F0E4]/80 hover:text-[#F4F0E4] border border-white/20"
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
              className="fixed inset-0 bg-[#12251C]/40 backdrop-blur-xs" 
              onClick={() => setIsSidebarMobileOpen(false)} 
            />
            
            <motion.aside 
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="w-64 flex flex-col justify-between z-50 relative p-6 bg-[#1F4A38] border-r border-[#17382B] text-[#F4F0E4]"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/15">
                  <span className="font-serif font-extrabold text-lg text-[#F4F0E4]">
                    GoalPod
                  </span>
                  <button onClick={() => setIsSidebarMobileOpen(false)} className="p-1 rounded-lg hover:bg-white/10 text-[#F4F0E4]">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-6 space-y-1.5 font-sans">
                  {sidebarItems.map((item) => {
                    const isActive = activeTab === item.id;
                    const mItemClass = `w-full flex items-center gap-3 px-4 py-3 text-[13px] font-bold transition-all relative cursor-pointer border-0 bg-transparent ${
                      isActive
                        ? "text-[#F4F0E4] bg-white/12 border-l-[3px] border-[#F2C230] rounded-r-xl rounded-l-none"
                        : "text-[#F4F0E4]/80 hover:text-[#F4F0E4] hover:bg-white/10 rounded-xl"
                    }`;
                    return (
                      <button
                        key={item.id}
                        onClick={() => { setActiveTab(item.id); setIsSidebarMobileOpen(false); }}
                        className={mItemClass}
                      >
                        {item.icon}
                        {item.label}
                      </button>
                    );
                  })}
                </nav>
                
                {isGoal ? (
                  <div className="py-3">
                    <button
                      onClick={() => { setIsCreatePodOpen(true); setIsSidebarMobileOpen(false); }}
                      className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-[#F4F0E4] hover:bg-white text-[#1F4A38] rounded-full text-[12.5px] font-bold transition-all hover:scale-[1.02] shadow-sm border-0 cursor-pointer"
                    >
                      <Plus className="w-4 h-4 text-[#1F4A38]" /> Create goal pod
                    </button>
                  </div>
                ) : (
                  <div className="py-3">
                    <button
                      onClick={() => { setIsCreateProjectOpen(true); setIsSidebarMobileOpen(false); }}
                      className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-[#F4F0E4] hover:bg-white text-[#1F4A38] rounded-full text-[12.5px] font-bold transition-all hover:scale-[1.02] shadow-sm border-0 cursor-pointer"
                    >
                      <Plus className="w-4 h-4 text-[#1F4A38]" /> Create Project
                    </button>
                  </div>
                )}
              </div>

              <div className="pt-6 space-y-3 border-t border-white/15">
                <div className="flex items-center gap-2.5">
                  <div className="w-8.5 h-8.5 rounded-full flex items-center justify-center font-bold text-[12px] bg-[#F4F0E4] text-[#1F4A38]">
                    {user?.name ? user.name[0].toUpperCase() : "U"}
                  </div>
                  <div className="font-sans text-left">
                    <span className="text-[13px] font-bold block leading-none text-[#F4F0E4]">
                      {user?.name}
                    </span>
                    <span className="text-[10px] block font-sans mt-1 font-bold text-[#F2C230]">
                      Lvl {level} · {xp} XP
                    </span>
                  </div>
                </div>
                <button
                  onClick={onLogout}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-2xl text-[12.5px] font-bold cursor-pointer bg-transparent border border-white/20 text-[#F4F0E4]/80 hover:text-[#F4F0E4] hover:bg-white/10"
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
        <header className="sticky top-0 backdrop-blur-md z-20 py-3 px-2 xs:px-4 sm:px-6 md:px-8 flex items-center justify-between bg-[#F4F0E4]/90 border-b border-[#D9D2BF]">
          
          {/* Mode Switcher Gate */}
          <div className="flex items-center gap-1 sm:gap-4">
            <button 
              onClick={() => setIsSidebarMobileOpen(true)}
              className="hidden md:block lg:hidden p-1.5 rounded-xl cursor-pointer hover:bg-[#EBE5D2] text-[#12251C]"
            >
              <Menu className="w-5 h-5" />
            </button>
 
            {/* HIGHLY VISIBLE Switcher Segmented Control */}
            <div className="p-1 rounded-2xl flex relative z-0 bg-[#EBE5D2]/70 border border-[#D9D2BF]">
              <button
                onClick={() => handleModeSwitch("goal")}
                className={`px-3 py-1.8 text-[11px] xs:text-[12px] font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 relative z-10 ${
                  isGoal 
                    ? "bg-[#1F4A38] text-[#F4F0E4] shadow-xs" 
                    : "text-[#12251C]/75 hover:text-[#1F4A38]"
                }`}
              >
                <Target className="w-3.5 h-3.5" />
                <span className="hidden min-[360px]:inline">Goal<span className="hidden sm:inline"> Mode</span></span>
              </button>
              <button
                onClick={() => handleModeSwitch("project")}
                className={`px-3 py-1.8 text-[11px] xs:text-[12px] font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 relative z-10 ${
                  mode === "project" 
                    ? "bg-[#1F4A38] text-[#F4F0E4] shadow-xs" 
                    : "text-[#12251C]/75 hover:text-[#1F4A38]"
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
              <Search className="absolute left-3.5 top-3.0 w-4.5 h-4.5 text-[#12251C]/40" />
              <input
                type="text"
                placeholder="Search workspaces..."
                className="rounded-2xl py-2 pl-9.5 pr-4 text-[12.5px] w-48 focus:w-60 transition-all duration-300 shadow-xs focus:outline-none bg-[#FBF8EF] border border-[#D9D2BF] text-[#12251C] placeholder-[#12251C]/45 focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]"
              />
            </div>
            
            {/* Notification alert icon */}
            <button 
              onClick={() => setIsNotificationsOpen(true)}
              className="p-2.5 rounded-2xl shadow-xs relative cursor-pointer transition-colors bg-[#FBF8EF] border border-[#D9D2BF] text-[#1F4A38] hover:bg-[#EBE5D2]"
            >
              <Bell className="w-4.5 h-4.5" />
              {notifications.some(n => !n.isRead) && (
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#F2C230] animate-ping" />
              )}
            </button>
 
            {/* Profile Avatar indicator */}
            <button 
              onClick={() => setActiveTab("settings")}
              className="w-9 h-9 rounded-2xl flex items-center justify-center font-bold text-[13px] border shadow-xs cursor-pointer bg-[#1F4A38] text-[#F4F0E4] border-[#1F4A38]"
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
      <div className="md:hidden fixed bottom-0 left-0 right-0 backdrop-blur-md z-40 pb-safe shadow-[0_-4px_20px_-4px_rgba(0,0,0,0.08)] bg-[#1F4A38]/95 border-t border-white/15">
        <div className="flex justify-around items-center h-16 px-2">
          {sidebarItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-center cursor-pointer border-0 bg-transparent transition-all duration-200 ${
                  isActive
                    ? "text-[#F2C230] font-black"
                    : "text-[#F4F0E4]/70 hover:text-[#F4F0E4]"
                }`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                  isActive 
                    ? "bg-[#F2C230] text-[#12251C] shadow-xs" 
                    : "hover:bg-white/10"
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
