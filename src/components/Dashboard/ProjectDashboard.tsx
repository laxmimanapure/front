import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { useGoalPod } from "../../context/GoalPodContext";
import type { Task } from "../../context/GoalPodContext";
import { Folder, Flame, Bot, Trophy, Calendar, Sparkles, CheckSquare, MessageSquare, BellRing, AlertTriangle, ArrowRight, X, Heart, Smile, TrendingUp, Plus } from "lucide-react";
import { aiService } from "../../services/ai";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

interface ProjectDashboardProps {
  onOpenCreateProject: () => void;
  onOpenJoinProject: () => void;
}

export default function ProjectDashboard({ onOpenCreateProject, onOpenJoinProject }: ProjectDashboardProps) {
  const {
    projects,
    activeProjectId,
    setActiveProjectId,
    activeProject,
    updateTaskStatus,
    updateTaskChecklist,
    addChecklistSubtask,
    addTaskComment,
    sendProjectChatMessage,
    user
  } = useGoalPod();

  const [activeTab, setActiveTab] = useState<"overview" | "chat" | "ai-coach">("overview");
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [chatMessage, setChatMessage] = useState("");
  const [twinInsight, setTwinInsight] = useState<{ insight: string; detail: string } | null>(null);
  const [hasFetchedTwin, setHasFetchedTwin] = useState(false);
  const [cheers, setCheers] = useState<{ id: number; x: number; y: number }[]>([]);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [commentText, setCommentText] = useState("");

  // Escape key listener to close details modal & body scroll lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedTask(null);
      }
    };
    if (selectedTask) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedTask]);

  useEffect(() => {
    if (activeTab === "chat" && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeProject?.chat?.length, activeTab]);

  // Reset twinInsight when active project changes
  useEffect(() => {
    setTwinInsight(null);
    setHasFetchedTwin(false);
  }, [activeProjectId]);

  useEffect(() => {
    if (activeTab === "ai-coach" && activeProjectId && !hasFetchedTwin && !twinInsight) {
      const loadTwin = async () => {
        setHasFetchedTwin(true);
        const res = await aiService.getAccountabilityTwinInsight();
        if (res) {
          setTwinInsight(res);
        } else {
          setTwinInsight({
            insight: "Sprint velocity is stable. Standard coaching checks are active.",
            detail: "The AI coach is temporarily offline. We are monitoring your task progress using local analytics."
          });
        }
      };
      loadTwin();
    }
  }, [activeProjectId, activeTab, twinInsight, hasFetchedTwin]);

  const triggerCheer = (e: React.MouseEvent) => {
    const newCheer = {
      id: Date.now(),
      x: e.clientX,
      y: e.clientY
    };
    setCheers((prev) => [...prev, newCheer]);
    setTimeout(() => {
      setCheers((prev) => prev.filter((c) => c.id !== newCheer.id));
    }, 1200);
  };

  const getChartData = () => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const chartData = [];
    // Generate simulated daily task completion logs for the project activity spline
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dayName = days[d.getDay()];
      chartData.push({
        name: dayName,
        count: Math.floor(Math.random() * 4) + (i === 1 || i === 2 ? 3 : 1)
      });
    }
    return chartData;
  };

  if (!activeProject) {
    return (
      <div className="border border-dashed border-slate-200 dark:border-slate-800 p-12 text-center rounded-3xl space-y-4 bg-white dark:bg-slate-900 max-w-4xl mx-auto">
        <Folder className="w-10 h-10 text-slate-400 mx-auto animate-pulse" />
        <h4 className="text-[15px] font-heading font-extrabold text-slate-900 dark:text-white">No active Project selected.</h4>
        <p className="text-slate-400 text-[13px] mb-4">Create your first collaborative team project or connect an existing repository.</p>
        <div className="flex justify-center gap-3">
          <button onClick={onOpenCreateProject} className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-[12.5px] font-bold cursor-pointer border-0 shadow-sm transition-all">+ Create Project</button>
          <button onClick={onOpenJoinProject} className="px-4 py-2 border border-slate-350 text-slate-700 dark:text-slate-330 rounded-xl text-[12.5px] font-bold cursor-pointer bg-transparent transition-all hover:bg-slate-50">Join Project</button>
        </div>
      </div>
    );
  }

  // Task metrics
  const totalTasks = activeProject.tasks.length;
  const completedTasks = activeProject.tasks.filter((t) => t.status === "Done").length;
  const delayedTasks = activeProject.tasks.filter((t) => {
    const isOverdue = new Date(t.deadline) < new Date() && t.status !== "Done";
    return isOverdue;
  }).length;

  const getPriorityColor = (priority: Task["priority"]) => {
    switch (priority) {
      case "Critical": return "bg-rose-50 text-rose-600 border border-rose-100 dark:bg-rose-950/20 dark:border-rose-900";
      case "High": return "bg-orange-50 text-orange-600 border border-orange-100 dark:bg-orange-950/20 dark:border-orange-900";
      case "Medium": return "bg-cyan-50 text-cyan-600 border border-cyan-100 dark:bg-cyan-950/20 dark:border-cyan-900";
      case "Low": return "bg-slate-100 text-slate-500 border border-slate-200 dark:bg-slate-800 dark:border-slate-700";
    }
  };

  const getHealthStatus = (score: number) => {
    if (score >= 80) return { label: "Healthy", color: "text-emerald-600 bg-emerald-50 border-emerald-105 dark:bg-emerald-955/20 dark:border-emerald-900", dot: "bg-emerald-500" };
    if (score >= 50) return { label: "At Risk", color: "text-amber-600 bg-amber-50 border-amber-105 dark:bg-amber-955/20 dark:border-amber-900", dot: "bg-amber-400" };
    return { label: "Critical", color: "text-rose-600 bg-rose-50 border-rose-105 dark:bg-rose-955/20 dark:border-rose-900", dot: "bg-rose-500" };
  };

  const health = getHealthStatus(activeProject.healthScore);

  // Mock standups for overview status rings
  const standups = [
    { name: "Laxmi", text: "Finished Dashboard layouts, working on setting up Kanban drag animation next.", date: "10:15 AM today" },
    { name: "Rahul", text: "Working on Auth APIs. Delayed due to server route issues, now back on track.", date: "09:30 AM today" },
    { name: "Priya", text: "Configuring MongoDB compound indexing. Will finish documentation before EOD.", date: "11:00 AM today" }
  ];

  // Contribution leaderboards
  const contributionLeaderboard = [
    { name: "Priya", score: 340, completed: 5, standups: 8, bugs: 2, avatar: "P" },
    { name: "Rahul", score: 310, completed: 4, standups: 7, bugs: 3, avatar: "R" },
    { name: "Laxmi", score: 290, completed: 3, standups: 8, bugs: 1, avatar: "L" },
    { name: "Aman", score: 180, completed: 1, standups: 4, bugs: 0, avatar: "A" }
  ];

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    await sendProjectChatMessage(activeProject.id, chatMessage);
    setChatMessage("");
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !selectedTask) return;
    addTaskComment(activeProject.id, selectedTask.id, commentText);

    // Refresh selectedTask to show new comment immediately
    const current = activeProject.tasks.find((t) => t.id === selectedTask.id);
    if (current) {
      setSelectedTask({
        ...current,
        comments: [...(current.comments || []), { user: user?.name || "User", text: commentText, date: "Just now" }]
      });
    }
    setCommentText("");
  };

  return (
    <div className="space-y-6 animate-fade-in w-full max-w-7xl mx-auto relative min-w-0">
      
      {/* Tiny decorative floating sparkles */}
      <div className="absolute top-[22%] left-[43%] w-3 h-3 text-cyan-250 animate-pulse pointer-events-none opacity-40 select-none hidden lg:block">✦</div>
      <div className="absolute top-[68%] left-[2%] w-2 h-2 text-rose-350 animate-ping pointer-events-none opacity-30 select-none hidden lg:block">✦</div>
      <div className="absolute top-[12%] right-[32%] w-4 h-4 text-amber-355 animate-bounce pointer-events-none opacity-45 select-none hidden lg:block">✦</div>

      {/* Floating cheer hearts container */}
      <AnimatePresence>
        {cheers.map((cheer) => (
          <motion.div
            key={cheer.id}
            initial={{ opacity: 1, scale: 0.5, x: cheer.x - 12, y: cheer.y - 12 }}
            animate={{ opacity: 0, scale: 1.5, y: cheer.y - 80, rotate: 15 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="fixed z-50 pointer-events-none text-rose-500 text-2xl"
          >
            ❤️
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Project Selector Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F7E6E4] dark:border-slate-800 pb-5">
        <div className="flex flex-col xs:flex-row items-start xs:items-center gap-4 text-left">
          <div className="w-13 h-13 rounded-full bg-gradient-to-tr from-cyan-500 via-cyan-600 to-rose-450 flex items-center justify-center text-white shrink-0 shadow-[0_4px_12px_rgba(6,182,212,0.15)]">
            <Folder className="w-6.5 h-6.5 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-[20px] font-heading font-extrabold text-[#2D294C] dark:text-white leading-none tracking-tight">{activeProject.name}</h3>
              <span className="text-[9.5px] uppercase tracking-wider bg-[#F7E6E4] px-2.5 py-1 rounded-full font-extrabold text-cyan-600 dark:text-cyan-400 font-sans border border-[#F7E6E4]/40">
                Sprint {activeProject.currentSprint} of {activeProject.sprintsCount}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-2 font-sans flex-wrap">
              <span className="text-[12px] text-[#9A7F84] font-medium leading-none">{activeProject.description}</span>
              {activeProject.description && <span className="w-1 h-1 rounded-full bg-[#CEB5C3] hidden sm:inline" />}
              <span className="text-[11.5px] font-bold text-[#6F6875] leading-none">Invite Code:</span>
              <span className="text-[11px] font-bold font-mono text-[#2D294C] bg-[#FCF7F2] dark:bg-slate-950/40 px-2.5 py-1 rounded-xl border border-[#F7E6E4] select-all leading-none" title="Double click to select">
                {activeProject.id}
              </span>
              <button onClick={() => { navigator.clipboard.writeText(activeProject.id); alert("Project invite code copied!"); }} className="px-2.5 py-1 bg-white hover:bg-slate-50 border border-[#CEB5C3] text-[10px] font-bold text-[#2D294C] hover:underline cursor-pointer rounded-xl transition-all shadow-xs leading-none">Copy</button>
            </div>
          </div>
        </div>

        <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-3 w-full sm:w-auto shrink-0">
          <select
            value={activeProjectId || ""}
            onChange={(e) => setActiveProjectId(e.target.value)}
            className="w-full xs:w-auto bg-[#FCF7F2] dark:bg-slate-900 border border-[#F7E6E4] dark:border-slate-800 rounded-2xl px-4 py-2.5 text-[12.5px] font-bold text-[#2D294C] dark:text-white focus:outline-none focus:border-cyan-500 shadow-xs cursor-pointer"
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          <div className="flex items-center gap-2 flex-wrap xs:flex-nowrap w-full xs:w-auto">
            <button
              onClick={onOpenCreateProject}
              className="flex-1 xs:flex-initial px-4 py-2.5 bg-[#2D294C] hover:bg-[#231F3C] text-white rounded-2xl text-[12.5px] font-bold shadow-xs transition-all cursor-pointer shrink-0 border-0 flex items-center justify-center gap-1"
            >
              <Plus className="w-4.5 h-4.5 text-white" /> Create Project
            </button>
            <button
              onClick={onOpenJoinProject}
              className="flex-1 xs:flex-initial px-4 py-2.5 border border-[#CEB5C3] text-[#2D294C] dark:text-slate-305 rounded-2xl text-[12.5px] font-bold shadow-xs transition-all cursor-pointer shrink-0 bg-white hover:bg-[#F7E6E4]/45 flex items-center justify-center"
            >
              Join Project
            </button>
          </div>
        </div>
      </div>

      {/* Tab Selection */}
      <div className="flex border-b border-[#F7E6E4] dark:border-slate-800 text-[13px] font-bold text-[#6F6875] relative z-0 overflow-x-auto no-scrollbar flex-nowrap whitespace-nowrap w-full max-w-full">
        {(["overview", "chat", "ai-coach"] as const).map((tab) => {
          const tabLabel = tab === "ai-coach" ? "AI PM & Insights" : tab === "chat" ? "Lounge Chat" : "Tasks Overview";
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3 transition-all relative capitalize cursor-pointer font-sans border-0 bg-transparent flex items-center gap-1.5 shrink-0 ${
                isActive ? "text-[#2D294C] dark:text-cyan-400 font-extrabold" : "hover:text-[#2D294C]/70"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeProjectTabLine"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2D294C] dark:bg-cyan-400"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
              {tabLabel}
              {isActive && <Sparkles className="w-3.5 h-3.5 text-cyan-600 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Tab Render: Overview */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          
          {/* Top Row: 3 visual reference widgets */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {/* Widget 1: Sprint Standup Streak / Velocity */}
            <div className="bg-[#FCF7F2] dark:bg-slate-900 border border-[#F7E6E4] dark:border-slate-800 p-5 rounded-[2rem] shadow-xs text-left flex flex-col justify-between min-h-[140px]">
              <div className="flex justify-between items-start">
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-2">
                    <Flame className="w-5 h-5 text-orange-500 fill-current animate-bounce" />
                    <span className="font-heading font-extrabold text-[14px] text-[#2D294C] dark:text-white">Daily Standups Status</span>
                  </div>
                  
                  {/* Member avatars with standup submission rings */}
                  <div className="flex items-center gap-3 pt-1">
                    {activeProject.members.map((name) => {
                      const submitted = standups.some((s) => s.name === name);
                      return (
                        <div key={name} className="relative group flex flex-col items-center">
                          <div className={`w-9 h-9 rounded-full border-2 flex items-center justify-center font-extrabold text-[11px] transition-all ${
                            submitted
                              ? "bg-cyan-50 dark:bg-cyan-950 border-cyan-400 text-cyan-700 dark:text-cyan-300 ring-4 ring-cyan-500/10"
                              : "bg-slate-100 dark:bg-slate-800 border-[#D8CDDA] text-[#6F6875] dark:text-slate-400"
                          }`}>
                            {name[0].toUpperCase()}
                          </div>
                          <div className="text-center mt-1">
                            <span className="text-[9.5px] font-bold text-[#6F6875] dark:text-slate-300 block truncate max-w-[50px] leading-none">{name}</span>
                            <span className="text-[8px] font-mono text-[#9A7F84] block leading-none mt-0.5">{submitted ? "Done" : "Pending"}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Big Folder icon representation */}
                <div className="flex flex-col items-center text-center shrink-0 ml-2 relative">
                  <div className="w-13 h-13 rounded-full bg-gradient-to-tr from-cyan-550 to-indigo-400 flex items-center justify-center shadow-[0_6px_16px_rgba(6,182,212,0.15)] animate-pulse relative">
                    <Folder className="w-6 h-6 text-white" />
                    <span className="absolute -top-1 -right-1 text-xs animate-bounce select-none">✨</span>
                  </div>
                  <span className="text-md font-heading font-extrabold text-[#2D294C] dark:text-cyan-455 block mt-2 font-mono leading-none">
                    Sprint {activeProject.currentSprint}
                  </span>
                  <span className="text-[8.5px] text-[#9A7F84] block mt-0.5 font-bold">Of {activeProject.sprintsCount} Sprints</span>
                </div>
              </div>
            </div>

            {/* Widget 2: AI PM Card */}
            <div className="bg-gradient-to-br from-cyan-50 via-white to-cyan-50/20 dark:from-cyan-950/20 dark:via-slate-900 dark:to-cyan-950/10 border border-[#F7E6E4] dark:border-cyan-900 p-5 rounded-[2rem] shadow-xs text-left flex flex-col justify-between min-h-[140px] relative overflow-hidden">
              <div className="flex justify-between items-start gap-3 relative z-10">
                <div className="space-y-1 max-w-[62%]">
                  <span className="text-[10.5px] font-extrabold tracking-widest text-[#2D294C] uppercase font-sans">AI PM is active!</span>
                  <p className="text-[11.5px] text-[#6F6875] dark:text-slate-350 leading-relaxed font-sans font-semibold">
                    Review automated task recommendations, build breakdowns, and plan sprints.
                  </p>
                </div>
                <div className="w-14 h-14 rounded-2xl overflow-hidden shrink-0 shadow-xs border border-[#F7E6E4] dark:border-cyan-900 animate-float">
                  <img src="/ai_coach_character.jpg" alt="AI PM Character" className="w-full h-full object-cover" />
                </div>
              </div>
              <button
                onClick={() => setActiveTab("ai-coach")}
                className="w-full py-2.5 bg-[#2D294C] hover:bg-[#231F3C] text-white rounded-2xl text-[12.5px] font-bold shadow-xs transition-all cursor-pointer border-0 flex items-center justify-center gap-1.5 relative z-10"
              >
                Ask AI PM <Sparkles className="w-3.5 h-3.5 text-white" />
              </button>
            </div>

            {/* Widget 3: Today's Sprint progress ring */}
            <div className="bg-[#FCF7F2] dark:bg-slate-900 border border-[#F7E6E4] dark:border-slate-800 p-5 rounded-[2rem] shadow-xs text-left min-h-[140px] flex items-center">
              <div className="flex justify-between items-center gap-4 w-full">
                <div className="flex flex-col items-center">
                  <span className="text-[11.5px] font-extrabold text-[#2D294C] dark:text-white mb-2 leading-none block font-heading">Sprint Progress</span>
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <svg className="w-16 h-16 transform -rotate-90">
                      <circle cx="32" cy="32" r="26" className="stroke-slate-100 dark:stroke-slate-800" strokeWidth="5" fill="transparent" />
                      <circle cx="32" cy="32" r="26" className="stroke-cyan-500" strokeWidth="5" fill="transparent"
                        strokeDasharray={2 * Math.PI * 26}
                        strokeDashoffset={2 * Math.PI * 26 * (1 - activeProject.progress / 100)}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute text-center font-sans">
                      <span className="text-[12px] font-heading font-extrabold text-[#2D294C] dark:text-white block leading-none">{activeProject.progress}%</span>
                      <span className="text-[7px] text-[#9A7F84] block uppercase font-bold tracking-wider mt-0.5">Progress</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 space-y-1.5 text-[10.5px] font-sans">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                    <span className="text-slate-500 font-medium">Tasks Done</span>
                    <span className="font-bold text-cyan-600 font-mono">{completedTasks}/{totalTasks}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                    <span className="text-slate-500 font-medium">Health</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200 font-mono">{health.label}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Overdue</span>
                    <span className="font-extrabold text-rose-500 uppercase font-mono text-[9px]">{delayedTasks} tasks</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Overdue/Pending alert warning */}
          {delayedTasks > 0 && (
            <div className="bg-amber-50/30 dark:bg-amber-950/10 border border-amber-100/50 dark:border-amber-900/40 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div className="flex gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
                <p className="text-[12.5px] text-slate-650 dark:text-slate-400 font-medium text-left">
                  Sprint progress is bottlenecked! There are <span className="font-bold text-slate-900 dark:text-white font-mono">{delayedTasks}</span> delayed task(s) past the deadline.
                </p>
              </div>
              <button
                onClick={() => alert("Alert reminders sent to teammates regarding overdue sprint tasks! 🔔")}
                className="px-4 py-2 bg-cyan-600 hover:bg-cyan-705 text-white rounded-xl text-[11.5px] font-bold transition-all cursor-pointer shadow-sm border-0"
              >
                Send Standup Nudge
              </button>
            </div>
          )}

          {/* Main Content Splitted Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
            
            {/* Left Column: Tasks list & standups feed */}
            <div className="lg:col-span-2 space-y-5">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-[14px] font-heading font-extrabold text-slate-900 dark:text-white">Sprint Tasks Pipeline</h4>
                  <span className="text-[11.5px] text-slate-450 font-medium">Select a task to update status & view checklist</span>
                </div>

                <div className="space-y-3.5">
                  {activeProject.tasks.length === 0 ? (
                    <div className="text-center py-8 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-slate-400 text-[12.5px] bg-white dark:bg-slate-900">
                      No tasks created for this project yet. Use Kanban Board to add tasks.
                    </div>
                  ) : (
                    activeProject.tasks.map((task) => {
                      const isCompleted = task.status === "Done";
                      const checkedSubtasks = task.checklist.filter(c => c.completed).length;
                      const totalSubtasks = task.checklist.length;
                      const checklistPct = totalSubtasks > 0 ? Math.round((checkedSubtasks / totalSubtasks) * 100) : 0;

                      return (
                        <div
                          key={task.id}
                          onClick={() => setSelectedTask(task)}
                          className={`border p-4.5 rounded-[2rem] flex flex-col justify-between gap-3.5 transition-all shadow-[0_1px_3px_rgba(45,41,76,0.02)] hover:shadow-md cursor-pointer text-left ${
                            isCompleted
                              ? "bg-emerald-50/10 dark:bg-emerald-950/10 border-emerald-100 dark:border-emerald-900/30"
                              : "bg-[#FCF7F2] dark:bg-slate-900 border-slate-250 dark:border-slate-800"
                          }`}
                        >
                          {/* Upper row: title, priority, status */}
                          <div className="flex items-start justify-between gap-3 text-left min-w-0">
                            <div className="flex items-center gap-3 min-w-0">
                              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                                isCompleted
                                  ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400"
                                  : "bg-cyan-100 dark:bg-cyan-950/40 text-cyan-600"
                              }`}>
                                <CheckSquare className="w-5 h-5" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <span className={`text-[14px] font-heading font-extrabold block break-words whitespace-normal ${
                                  isCompleted ? "text-emerald-900 dark:text-emerald-250" : "text-slate-900 dark:text-white"
                                }`}>{task.title}</span>
                                <span className={`text-[10.5px] font-medium leading-none block mt-1 ${
                                  isCompleted ? "text-emerald-600/70" : "text-slate-400"
                                }`}>Category: {task.category} · Assignee: {task.assignedTo || "Unassigned"}</span>
                              </div>
                            </div>

                            <div className="text-right flex flex-col items-end gap-1.5">
                              <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${getPriorityColor(task.priority)}`}>
                                {task.priority}
                              </span>
                              <span className={`text-[10px] block font-mono font-bold ${
                                isCompleted ? "text-emerald-700 dark:text-emerald-450" : "text-slate-450"
                              }`}>{task.status}</span>
                            </div>
                          </div>

                          {/* Mid row: subtask checklist progress bar */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-[9.5px] font-bold text-slate-400 font-mono">
                              <span>Subtasks Completion</span>
                              <span>{checkedSubtasks}/{totalSubtasks} ({checklistPct}%)</span>
                            </div>
                            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                              <motion.div
                                className={`h-full rounded-full ${
                                  isCompleted ? "bg-emerald-500" : "bg-cyan-500"
                                }`}
                                initial={{ width: 0 }}
                                animate={{ width: `${checklistPct}%` }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                              />
                            </div>
                          </div>

                          {/* Bottom row: messages indicator, date, cheers */}
                          <div className="flex items-center justify-between gap-4 pt-1 flex-wrap" onClick={(e) => e.stopPropagation()}>
                            <div className="text-[11px] text-slate-400 font-sans flex items-center gap-3">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                Due {task.deadline}
                              </span>
                              {task.comments.length > 0 && (
                                <span className="flex items-center gap-1 font-mono">
                                  <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                                  {task.comments.length}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-2">
                              {/* Cheer button */}
                              <button
                                onClick={(e) => {
                                  triggerCheer(e);
                                }}
                                className="p-2 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900 text-rose-500 rounded-xl flex items-center justify-center cursor-pointer shadow-xs transition-all"
                                title="Cheer task progression!"
                              >
                                <Heart className="w-3.5 h-3.5 fill-current" />
                              </button>

                              {/* Trigger detail/update status view */}
                              <button
                                onClick={() => setSelectedTask(task)}
                                className="px-4 py-2 bg-[#2D294C] hover:bg-[#231F3C] text-white text-[11.5px] font-bold rounded-xl transition-all cursor-pointer border-0 shadow-sm"
                              >
                                Update Task
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Log Daily Standup Banner */}
              <div className="p-6 bg-gradient-to-r from-cyan-105/30 to-cyan-50/10 dark:from-cyan-950/15 dark:to-slate-900 border border-cyan-100/50 dark:border-cyan-950 rounded-[2rem] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3 opacity-20">
                  <Sparkles className="w-16 h-16 text-cyan-400" />
                </div>
                <div className="flex items-center gap-4 text-left">
                  <div className="w-10 h-10 rounded-2xl bg-white dark:bg-slate-900 flex items-center justify-center border border-cyan-100 dark:border-slate-800 shadow-sm shrink-0">
                    <Smile className="w-5.5 h-5.5 text-cyan-605" />
                  </div>
                  <div>
                    <p className="text-[13.5px] font-heading font-extrabold text-slate-900 dark:text-white">Daily Sprint Standups Log</p>
                    <p className="text-[10.5px] text-slate-450 mt-0.5">Sync daily milestones and report active blockers instantly.</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const txt = prompt("Enter your daily standup description (e.g. Completed Auth routing, working on Redux store):");
                    if (txt) {
                      alert("Standup submitted successfully! +10 XP contribution points.");
                    }
                  }}
                  className="px-4 py-2 bg-[#2D294C] hover:bg-[#231F3C] text-white rounded-xl text-[12px] font-bold shadow-sm transition-all cursor-pointer border-0 shrink-0"
                >
                  Log Standup
                </button>
              </div>
            </div>

            {/* Right Column: Weekly Activity chart & members listings */}
            <div className="space-y-6">
              
              {/* Recharts Area Chart spline */}
              <div className="bg-[#FCF7F2] dark:bg-slate-900 border border-slate-250 dark:border-slate-800 p-5 rounded-[2rem] shadow-[0_1px_3px_rgba(45,41,76,0.02)] space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-cyan-600" />
                    <span className="font-heading font-extrabold text-[14px] text-slate-900 dark:text-white">Weekly Activity</span>
                  </div>
                  <span className="text-[9.5px] text-slate-450 font-extrabold uppercase tracking-wider font-mono bg-cyan-50 dark:bg-cyan-950/40 px-2 py-0.5 rounded leading-none">
                    TASKS DONE
                  </span>
                </div>

                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={getChartData()} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorActivityProject" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="name" stroke="#9A7F84" fontSize={9.5} tickLine={false} axisLine={false} />
                      <YAxis stroke="#9A7F84" fontSize={9.5} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: "#FCF7F2", 
                          borderColor: "#D8CDDA", 
                          borderRadius: "12px", 
                          fontSize: "11px", 
                          color: "#2D294C",
                          fontFamily: "Inter" 
                        }} 
                      />
                      <Area type="monotone" dataKey="count" stroke="#06b6d4" strokeWidth={2.5} fillOpacity={1} fill="url(#colorActivityProject)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Project Members Status */}
              <div className="bg-[#FCF7F2] dark:bg-slate-900 border border-slate-255 dark:border-slate-800 p-5 rounded-[2rem] shadow-[0_1px_3px_rgba(45,41,76,0.02)] space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                  <span className="font-heading font-extrabold text-[14px] text-slate-900 dark:text-white">Active Team Members</span>
                  <span className="text-[10px] text-slate-400 font-bold">{activeProject.members.length} Members</span>
                </div>
                
                <div className="space-y-2.5">
                  {activeProject.members.map((name) => {
                    const scoreObj = contributionLeaderboard.find((l) => l.name === name) || { score: 120, completed: 1 };
                    const submitted = standups.some((s) => s.name === name);

                    return (
                      <div 
                        key={name}
                        className={`flex items-center justify-between p-3 rounded-2xl border transition-all ${
                          submitted
                            ? "bg-cyan-50/10 dark:bg-cyan-950/10 border-cyan-100 dark:border-cyan-900/30 text-cyan-800 dark:text-cyan-400"
                            : "bg-slate-50/50 dark:bg-slate-955/20 border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 text-left">
                          <div className={`w-7.5 h-7.5 rounded-full flex items-center justify-center font-extrabold text-[11px] border ${
                            submitted
                              ? "bg-cyan-100 border-cyan-250 text-cyan-700 dark:bg-cyan-950"
                              : "bg-slate-100 border-slate-200 text-slate-500 dark:bg-slate-850 dark:border-slate-800"
                          }`}>
                            {name[0].toUpperCase()}
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-[12px] font-bold block leading-none">{name}</span>
                            <span className="text-[9px] font-mono block opacity-60 leading-none mt-0.5">{scoreObj.score} pts · {scoreObj.completed} tasks done</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {!submitted && name !== user?.name && (
                            <button
                              onClick={() => alert(`Standup reminder nudge notification sent to ${name}! 🔔`)}
                              className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-500 rounded-lg text-[9.5px] font-bold uppercase transition-all cursor-pointer border border-rose-100 flex items-center gap-1"
                              title={`Nudge ${name}`}
                            >
                              <BellRing className="w-3 h-3" /> Nudge
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom advisory rocket card */}
              <div className="p-5 bg-gradient-to-tr from-rose-50/20 to-cyan-50/10 dark:from-cyan-950/10 dark:to-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2rem] flex flex-col items-center justify-center text-center space-y-2 min-h-[140px]">
                <div className="text-[18px] font-heading font-extrabold text-[#2D294C] dark:text-white leading-none">COLLABORATE. PLAN. WIN.</div>
                <p className="text-[10.5px] text-slate-450 leading-relaxed max-w-[200px]">Log standups, write unit tests, and help your team win the sprint challenge!</p>
                <div className="text-3xl animate-bounce pt-1">🚀</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab Render: Chat */}
      {activeTab === "chat" && (
        <div className="bg-[#FCF7F2] dark:bg-slate-900 border border-slate-250 dark:border-slate-80 rounded-3xl flex flex-col h-[480px]">
          {/* Header */}
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2 text-left">
            <MessageSquare className="w-4.5 h-4.5 text-cyan-600" />
            <span className="font-heading font-extrabold text-[13.5px] text-slate-900 dark:text-white">Project Lounge Chat</span>
          </div>
          
          {/* Messages feed */}
          <div className="flex-1 overflow-y-auto no-scrollbar p-5 space-y-4">
            {(!activeProject.chat || activeProject.chat.length === 0) ? (
              <div className="text-center text-slate-450 text-[12px] py-12">No messages. Start the project sync discussion!</div>
            ) : (
              (activeProject.chat || []).map((chat: any, idx: number) => {
                const isCurrentUser = chat.user === user?.name;
                const chatTime = chat.time ? new Date(chat.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Just now";
                return (
                  <div key={idx} className={`flex items-start gap-2.5 ${isCurrentUser ? "flex-row-reverse" : ""}`}>
                    <div className="w-7 h-7 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400 flex items-center justify-center text-[10.5px] font-extrabold shrink-0 border border-cyan-200 dark:border-cyan-900/50">
                      {chat.user[0]}
                    </div>
                    <div className={`space-y-0.5 max-w-[70%] ${isCurrentUser ? "text-right" : ""}`}>
                      <div className="flex items-center gap-1.5 justify-start text-[11px] font-bold text-slate-450">
                        <span>{chat.user}</span>
                        <span>·</span>
                        <span className="font-mono text-[9px] lowercase font-normal">{chatTime}</span>
                      </div>
                      <div 
                        className={`p-3 rounded-2xl text-[12.5px] leading-relaxed text-left inline-block ${
                          isCurrentUser
                            ? "text-white rounded-tr-none"
                            : "bg-white dark:bg-slate-955/50 dark:text-slate-350 border border-slate-100 dark:border-slate-80 rounded-tl-none"
                        }`}
                        style={isCurrentUser ? { backgroundColor: '#2D294C' } : undefined}
                      >
                        {chat.text}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input form */}
          <form onSubmit={handleSendChat} className="p-3 border-t border-slate-100 dark:border-slate-800 flex gap-2">
            <input
              type="text"
              placeholder={`Message project ${activeProject.name}...`}
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              className="flex-1 bg-white dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2 text-[12.5px] focus:outline-none focus:border-cyan-500 dark:text-white"
            />
            <button
              type="submit"
              className="px-4 bg-[#2D294C] hover:bg-[#231F3C] text-white rounded-xl text-[12px] font-bold cursor-pointer transition-colors shadow-xs border-0"
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* Tab Render: AI PM & Insights */}
      {activeTab === "ai-coach" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
          
          {/* Left Column: AI Advisor & Retrospective Reflections */}
          <div className="space-y-6">
            
            {/* AI Advisor Panel */}
            <div className="bg-[#FCF7F2] dark:bg-slate-900 border border-slate-250 dark:border-slate-80 p-6 rounded-3xl shadow-[0_1px_2px_rgba(0,0,0,0.01)] space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Bot className="w-5 h-5 text-cyan-600 shrink-0" />
                  <span className="font-heading font-extrabold text-[14px] text-slate-950 dark:text-white">AI Project Advisor</span>
                </div>
                <span className="text-[9.5px] uppercase font-extrabold tracking-widest text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-mono">
                  Active
                </span>
              </div>

              <div className="p-4 bg-white dark:bg-slate-955/50 border border-slate-100 dark:border-slate-80 rounded-2xl text-[12.5px] leading-relaxed text-slate-500 dark:text-slate-350 space-y-2 text-left">
                <p className="font-semibold text-slate-800 dark:text-slate-200">
                  {twinInsight ? twinInsight.insight.replace(/habit/gi, "sprint task").replace(/GoalPod/gi, "Project Workspace") : `"Sprint velocity is stable. Rahul is assigned to Backend modules but has two bottlenecking tasks. Shift priority configurations."`}
                </p>
                <p className="text-slate-400 dark:text-slate-500 text-[11px]">
                  {twinInsight ? twinInsight.detail.replace(/check-in/gi, "sprint commits") : "Velocity projections indicate release timeline consistency at 88%."}
                </p>
              </div>

              <button
                onClick={() => alert(`Sprint Allocator: Task allocations and critical deadlines optimized successfully!`)}
                className="w-full py-2.5 border border-cyan-100 dark:border-cyan-900 text-cyan-600 hover:bg-cyan-50/30 text-[12px] font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 bg-transparent"
              >
                <Sparkles className="w-4 h-4 text-cyan-600" />
                Optimize Backlog Assignments
              </button>
            </div>

            {/* AI Retrospective reflections */}
            <div className="bg-[#FCF7F2] dark:bg-slate-900 border border-slate-250 dark:bg-slate-855 p-6 rounded-3xl shadow-[0_1px_2px_rgba(0,0,0,0.01)] space-y-4">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-5 h-5 text-indigo-500 shrink-0" />
                <span className="font-heading font-extrabold text-[14px] text-slate-955 dark:text-white">Sprint Retrospective reflection</span>
              </div>

              <div className="space-y-3 text-left">
                <div className="flex justify-between items-center text-[12.5px]">
                  <span className="text-slate-500">Sprint Completion Rate:</span>
                  <span className="font-bold text-emerald-600 font-mono">75%</span>
                </div>
                <div className="text-[12.5px] leading-relaxed text-slate-500 dark:text-slate-400 font-medium">
                  Your project team has completed 75% committed sprint tasks. Backlog velocity is stable. Review bottlenecks typically build on Thursdays as documentation requirements compound.
                </div>
              </div>

              <button
                onClick={() => alert(`Advisory suggestions:\n- Setup reminder alerts for review approvals on Wednesday evenings.\n- Support Aman on Presentation tasks.\n- Clean up documentation dependencies before Friday release.`)}
                className="w-full py-2.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-350 text-[12px] font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 border border-slate-200"
              >
                View PM Suggestions
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Column: AI Sprint Quest Challenge */}
          <div>
            <div className="bg-[#FCF7F2] dark:bg-slate-900 border border-slate-255 dark:border-slate-80 p-6 rounded-3xl shadow-[0_1px_2px_rgba(0,0,0,0.01)] space-y-4 h-full flex flex-col justify-between">
              <div className="space-y-4 text-left">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Trophy className="w-5 h-5 text-amber-500 shrink-0" />
                    <span className="font-heading font-extrabold text-[14px] text-slate-950 dark:text-white">AI Sprint Quest</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded font-mono">
                    +200 XP
                  </span>
                </div>

                <div className="space-y-2">
                  <h5 className="text-[13.5px] font-bold text-slate-900 dark:text-white">The Zero-Overdue Sprint</h5>
                  <p className="text-[12.5px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    Successfully complete all active, backlogged, and review-pending sprint tasks without letting any milestone run past its due date.
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex justify-between items-center text-[11px] font-bold text-slate-400 border-t border-slate-50 dark:border-slate-850 pt-3">
                  <span>Difficulty: Hard</span>
                  <span>Ends: Aug 21, 2026</span>
                </div>

                <button
                  onClick={() => alert("Sprint Quest Accepted! Work collaboratively and win.")}
                  className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-705 text-white rounded-xl text-[12px] font-bold transition-all cursor-pointer shadow-sm border-0"
                >
                  Accept Sprint Quest
                </button>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Task Details Centered Modal */}
      {createPortal(
        <AnimatePresence>
          {selectedTask && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/10 dark:bg-slate-950/25"
              onClick={() => setSelectedTask(null)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 flex flex-col max-h-[85vh] relative z-[9999] shadow-2xl overflow-hidden animate-fade-in"
            >
              <div className="flex flex-col h-full overflow-y-auto no-scrollbar pr-1">
                
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-850">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono">Task Details</span>
                  <button onClick={() => setSelectedTask(null)} className="p-1 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg cursor-pointer">
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                </div>

                <div className="py-6 space-y-6 flex-1 text-left">
                  {/* Title & Description with icon */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 text-cyan-600 flex items-center justify-center shrink-0">
                      <CheckSquare className="w-6 h-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[18px] font-heading font-extrabold text-slate-900 dark:text-white leading-normal">
                        {selectedTask.title}
                      </h3>
                      <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed mt-2">
                        {selectedTask.description || "No description provided."}
                      </p>
                    </div>
                  </div>

                  {/* Task Settings Grid (2 columns on mobile, 4 columns on desktop/tablet) */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-[12.5px] border-t border-b border-slate-50 dark:border-slate-850 py-4 font-medium text-slate-500">
                    <div>
                      <span className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold mb-1">Assignee</span>
                      <span className="text-slate-805 dark:text-slate-200 font-bold">{selectedTask.assignedTo || "Unassigned"}</span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold mb-1">Deadline</span>
                      <span className="text-slate-800 dark:text-slate-200 font-bold font-mono">{selectedTask.deadline || "No deadline"}</span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold mb-1">Category</span>
                      <span className="text-slate-800 dark:text-slate-200 font-bold">{selectedTask.category || "General"}</span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold mb-1">XP Reward</span>
                      <span className="text-emerald-600 font-bold font-mono">+{selectedTask.xpReward || 20} XP</span>
                    </div>
                  </div>

                  {/* Priority & Status picker */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold mb-2">Priority</span>
                      <div className="flex items-center gap-2">
                        <span className={`w-3.5 h-3.5 rounded-full ${
                          selectedTask.priority === "Critical" || selectedTask.priority === "High" ? "bg-amber-500" : "bg-cyan-500"
                        }`} />
                        <span className="text-slate-800 dark:text-slate-200 font-bold text-[13px]">{selectedTask.priority || "Medium"}</span>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold mb-2">Update Status</label>
                      <select
                        value={selectedTask.status}
                        onChange={(e) => {
                          const newStat = e.target.value as Task["status"];
                          updateTaskStatus(activeProject.id, selectedTask.id, newStat);
                          setSelectedTask({ ...selectedTask, status: newStat });
                        }}
                        className="w-full bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 text-[13px] font-bold dark:text-white"
                      >
                        {["Backlog", "To Do", "In Progress", "Review", "Testing", "Done"].map((statusVal) => (
                          <option key={statusVal} value={statusVal}>{statusVal}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Checklist Subtasks */}
                  <div className="space-y-3">
                    <span className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold">Subtasks Checklist</span>
                    <div className="space-y-2">
                      {(selectedTask.checklist || []).map((chk, index) => (
                        <label 
                          key={index} 
                          className="flex items-center gap-2.5 text-[12.5px] cursor-pointer text-slate-655 dark:text-slate-350"
                        >
                          <input
                            type="checkbox"
                            checked={chk.completed}
                            onChange={(e) => {
                              const checked = e.target.checked;
                              updateTaskChecklist(activeProject.id, selectedTask.id, index, checked);
                              const updatedCheck = (selectedTask.checklist || []).map((c, i) =>
                                i === index ? { ...c, completed: checked } : c
                              );
                              setSelectedTask({ ...selectedTask, checklist: updatedCheck });
                            }}
                            className="rounded border-slate-200 text-cyan-600 focus:ring-cyan-500 w-4.5 h-4.5 cursor-pointer"
                          />
                          <span className={chk.completed ? "line-through text-slate-400 font-medium" : "font-medium"}>
                            {chk.item}
                          </span>
                        </label>
                      ))}
                    </div>

                    {/* Add Checklist subtask form */}
                    <form onSubmit={async (e) => {
                      e.preventDefault();
                      const form = e.currentTarget;
                      const input = form.elements.namedItem("subtaskText") as HTMLInputElement;
                      const val = input.value.trim();
                      if (!val) return;
                      // Call backend API directly via destructured action
                      await addChecklistSubtask(activeProject.id, selectedTask.id, val);
                      // Update modal state local checklist array instantly
                      setSelectedTask({
                        ...selectedTask,
                        checklist: [...(selectedTask.checklist || []), { item: val, completed: false }]
                      });
                      input.value = "";
                    }} className="flex gap-2 pt-1 max-w-md">
                      <input
                        type="text"
                        name="subtaskText"
                        placeholder="+ Add a subtask"
                        className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2 text-[12.5px] focus:outline-none focus:border-cyan-500 dark:text-white"
                      />
                      <button type="submit" className="px-4 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-[12.5px] font-bold cursor-pointer border-0">
                        Add
                      </button>
                    </form>
                  </div>

                  {/* Comments Box */}
                  <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-850/50">
                    <span className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold">Comments ({(selectedTask.comments || []).length})</span>
                    
                    {/* Add Comment */}
                    <form onSubmit={handleAddComment} className="flex gap-2 items-center">
                      <div className="w-8 h-8 rounded-full bg-cyan-100 text-cyan-700 flex items-center justify-center font-bold text-[11px] shrink-0">
                        {(user?.name || "User")[0]}
                      </div>
                      <input
                        type="text"
                        placeholder="Add a comment..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 rounded-xl px-3.5 py-2 text-[12.5px] focus:outline-none focus:border-cyan-500 dark:text-white"
                      />
                      <button type="submit" className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-[12.5px] font-bold cursor-pointer shrink-0 border-0 flex items-center justify-center">
                        Send
                      </button>
                    </form>

                    {/* Comments list feed */}
                    <div className="space-y-3 max-h-48 overflow-y-auto no-scrollbar pr-1">
                      {(selectedTask.comments || []).map((c, i) => (
                        <div key={i} className="flex gap-2.5 text-[12px] bg-slate-50/50 dark:bg-slate-950/20 p-2.5 rounded-xl border border-slate-100 dark:border-slate-850">
                          <div className="w-6 h-6 rounded-full bg-cyan-100 text-cyan-700 flex items-center justify-center font-bold text-[10px] shrink-0">
                            {c.user ? c.user[0] : "U"}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 font-bold text-slate-400 text-[10.5px]">
                              <span>{c.user || "User"}</span>
                              <span>·</span>
                              <span className="font-normal font-mono text-[9.5px]">{c.date || "Just now"}</span>
                            </div>
                            <p className="text-slate-655 dark:text-slate-350 leading-relaxed font-medium mt-0.5">{c.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Footer with Created/Updated info */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-850/50 text-[10.5px] text-slate-400 flex justify-between">
                  <span>Created: {selectedTask.createdAt ? new Date(selectedTask.createdAt).toLocaleString() : "Recently"}</span>
                  <span>Last updated: {selectedTask.updatedAt ? new Date(selectedTask.updatedAt).toLocaleString() : "Recently"}</span>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>,
      document.body
    )}

    </div>
  );
}
