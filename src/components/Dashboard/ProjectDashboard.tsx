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
      <div className="border border-dashed border-[#D9D2BF] p-12 text-center rounded-2xl space-y-4 bg-white max-w-4xl mx-auto shadow-xs font-sans">
        <div className="w-12 h-12 rounded-xl bg-[#1F4A38]/10 text-[#1F4A38] flex items-center justify-center mx-auto">
          <Folder className="w-6 h-6 animate-pulse" />
        </div>
        <h4 className="text-base font-bold text-[#12251C]">No active Project selected</h4>
        <p className="text-xs text-[#12251C]/70 mb-4">Create your first collaborative team project or connect an existing codebase.</p>
        <div className="flex justify-center gap-2.5">
          <button onClick={onOpenCreateProject} className="px-4 py-2 bg-[#1F4A38] hover:bg-[#16382A] text-[#F4F0E4] rounded-xl text-xs font-bold cursor-pointer border-0 shadow-xs transition-all">+ Create Project</button>
          <button onClick={onOpenJoinProject} className="px-4 py-2 border border-[#D9D2BF] text-[#12251C] rounded-xl text-xs font-bold cursor-pointer bg-white transition-all hover:bg-[#EBE5D2]">Join Project</button>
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
      case "Critical":
        return "bg-[#FEE2E2] text-[#B91C1C] border border-[#FCA5A5] font-extrabold ring-1 ring-[#DC2626]/20";
      case "High":
        return "bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A] font-bold";
      case "Medium":
        return "bg-[#E8F5E9] text-[#2E7D32] border border-[#C8E6C9] font-bold";
      case "Low":
        return "bg-[#F1F5F9] text-[#475569] border border-[#CBD5E1] font-semibold";
      default:
        return "bg-[#F1F5F9] text-[#475569] border border-[#CBD5E1]";
    }
  };

  const getHealthStatus = (score: number) => {
    if (score >= 80) return { 
      label: "Healthy", 
      color: "text-[#2E7D32] bg-[#E8F5E9] border border-[#C8E6C9]", 
      dot: "bg-[#2E7D32]" 
    };
    if (score >= 50) return { 
      label: "At Risk", 
      color: "text-[#B45309] bg-[#FEF3C7] border border-[#FDE68A]", 
      dot: "bg-[#D97706]" 
    };
    return { 
      label: "Critical", 
      color: "text-[#B91C1C] bg-[#FEE2E2] border border-[#FCA5A5]", 
      dot: "bg-[#DC2626]" 
    };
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
    <div className="space-y-5 animate-fade-in w-full max-w-7xl mx-auto relative min-w-0 font-sans">
      
      {/* Floating cheer hearts container */}
      <AnimatePresence>
        {cheers.map((cheer) => (
          <motion.div
            key={cheer.id}
            initial={{ opacity: 1, scale: 0.5, x: cheer.x - 12, y: cheer.y - 12 }}
            animate={{ opacity: 0, scale: 1.5, y: cheer.y - 80, rotate: 15 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="fixed z-50 pointer-events-none text-[#DC2626] text-2xl"
          >
            ❤️
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Project Selector Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D9D2BF] pb-4">
        <div className="flex flex-col xs:flex-row items-start xs:items-center gap-3.5 text-left">
          <div className="w-12 h-12 rounded-xl bg-[#1F4A38]/10 text-[#1F4A38] border border-[#1F4A38]/20 flex items-center justify-center shrink-0">
            <Folder className="w-6 h-6 text-[#1F4A38]" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#12251C] leading-none tracking-tight">
                {activeProject.name}
              </h1>
              <span className="text-xs font-bold bg-[#1F4A38]/10 text-[#1F4A38] border border-[#1F4A38]/20 px-2.5 py-0.5 rounded-full">
                Sprint {activeProject.currentSprint} of {activeProject.sprintsCount}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-1.5 flex-wrap text-xs">
              <span className="text-[#12251C]/70 font-medium leading-none">{activeProject.description}</span>
              {activeProject.description && <span className="w-1 h-1 rounded-full bg-[#D9D2BF] hidden sm:inline" />}
              <span className="font-bold text-[#12251C]/70 leading-none">Invite Code:</span>
              <span className="font-semibold text-[#12251C] bg-white px-2 py-0.5 rounded-lg border border-[#D9D2BF] select-all leading-none" title="Double click to select">
                {activeProject.id}
              </span>
              <button 
                onClick={() => { navigator.clipboard.writeText(activeProject.id); alert("Project invite code copied!"); }} 
                className="px-2 py-0.5 bg-white hover:bg-[#EBE5D2] border border-[#D9D2BF] text-[10px] font-bold text-[#12251C] cursor-pointer rounded-md transition-all shadow-xs leading-none"
              >
                Copy
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-2.5 w-full sm:w-auto shrink-0">
          <select
            value={activeProjectId || ""}
            onChange={(e) => setActiveProjectId(e.target.value)}
            className="w-full xs:w-auto bg-white border border-[#D9D2BF] rounded-xl px-3.5 py-2 text-xs font-bold text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230] shadow-xs cursor-pointer"
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          <div className="flex items-center gap-2 flex-wrap xs:flex-nowrap w-full xs:w-auto">
            <button
              onClick={onOpenCreateProject}
              className="flex-1 xs:flex-initial px-3.5 py-2 bg-[#1F4A38] hover:bg-[#16382A] text-[#F4F0E4] rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer shrink-0 border-0 flex items-center justify-center gap-1"
            >
              <Plus className="w-4 h-4 text-[#F4F0E4]" /> Create Project
            </button>
            <button
              onClick={onOpenJoinProject}
              className="flex-1 xs:flex-initial px-3.5 py-2 border border-[#D9D2BF] text-[#12251C] rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer shrink-0 bg-white hover:bg-[#EBE5D2] flex items-center justify-center"
            >
              Join Project
            </button>
          </div>
        </div>
      </div>

      {/* Tab Selection */}
      <div className="flex border-b border-[#D9D2BF] text-xs sm:text-sm font-bold text-[#12251C]/60 relative z-0 overflow-x-auto no-scrollbar flex-nowrap whitespace-nowrap w-full max-w-full">
        {(["overview", "chat", "ai-coach"] as const).map((tab) => {
          const tabLabel = tab === "ai-coach" ? "AI PM & Insights" : tab === "chat" ? "Lounge Chat" : "Tasks Overview";
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2.5 transition-all relative capitalize cursor-pointer font-sans border-0 bg-transparent flex items-center gap-1.5 shrink-0 ${
                isActive ? "text-[#12251C] font-extrabold" : "hover:text-[#12251C]"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeProjectTabLine"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1F4A38]"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
              {tabLabel}
              {isActive && <Sparkles className="w-3.5 h-3.5 text-[#F2C230] shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Tab Render: Overview */}
      {activeTab === "overview" && (
        <div className="space-y-5">
          
          {/* Top Row: 3 visual reference widgets */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Widget 1: Sprint Standup Streak / Velocity */}
            <div className="bg-white border border-[#D9D2BF] p-5 rounded-2xl shadow-xs text-left flex flex-col justify-between min-h-[140px]">
              <div className="flex justify-between items-start">
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-2">
                    <Flame className="w-5 h-5 text-[#F2C230] fill-current" />
                    <span className="font-sans font-bold text-[14px] text-[#12251C]">Daily Standups Status</span>
                  </div>
                  
                  {/* Member avatars with standup submission rings */}
                  <div className="flex items-center gap-3 pt-1">
                    {activeProject.members.map((name) => {
                      const submitted = standups.some((s) => s.name === name);
                      return (
                        <div key={name} className="relative group flex flex-col items-center">
                          <div className={`w-9 h-9 rounded-full border-2 flex items-center justify-center font-bold text-[11px] transition-all ${
                            submitted
                              ? "bg-[#E8F5E9] border-[#2E7D32] text-[#2E7D32] ring-2 ring-[#2E7D32]/20"
                              : "bg-[#F4F0E4] border-[#D9D2BF] text-[#5F8F6B]"
                          }`}>
                            {name[0].toUpperCase()}
                          </div>
                          <div className="text-center mt-1">
                            <span className="text-[10px] font-bold text-[#12251C] block truncate max-w-[50px] leading-none">{name}</span>
                            <span className={`text-[8.5px] font-semibold block leading-none mt-0.5 ${submitted ? "text-[#2E7D32]" : "text-[#5F8F6B]"}`}>
                              {submitted ? "Done" : "Pending"}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Big Folder icon representation */}
                <div className="flex flex-col items-center text-center shrink-0 ml-2 relative">
                  <div className="w-12 h-12 rounded-full bg-[#1F4A38] text-[#F2C230] flex items-center justify-center shadow-xs relative">
                    <Folder className="w-6 h-6 text-[#F4F0E4]" />
                  </div>
                  <span className="text-sm font-sans font-bold text-[#12251C] block mt-2 leading-none">
                    Sprint {activeProject.currentSprint}
                  </span>
                  <span className="text-[9.5px] text-[#5F8F6B] block mt-0.5 font-medium">Of {activeProject.sprintsCount} Sprints</span>
                </div>
              </div>
            </div>

            {/* Widget 2: AI PM Card */}
            <div className="bg-white border border-[#D9D2BF] p-5 rounded-2xl shadow-xs text-left flex flex-col justify-between min-h-[140px] relative overflow-hidden">
              <div className="flex justify-between items-start gap-3 relative z-10">
                <div className="space-y-1 max-w-[62%]">
                  <span className="text-[11px] font-bold tracking-wider text-[#1F4A38] uppercase font-sans">AI PM is active!</span>
                  <p className="text-[12px] text-[#5F8F6B] leading-relaxed font-sans font-medium">
                    Review automated task recommendations, build breakdowns, and plan sprints.
                  </p>
                </div>
                <div className="w-14 h-14 rounded-2xl overflow-hidden shrink-0 shadow-xs border border-[#D9D2BF]">
                  <img src="/ai_coach_character.jpg" alt="AI PM Character" className="w-full h-full object-cover" />
                </div>
              </div>
              <button
                onClick={() => setActiveTab("ai-coach")}
                className="w-full py-2.5 bg-[#F2C230] hover:bg-[#dfb128] text-[#12251C] rounded-xl text-[12.5px] font-bold shadow-xs transition-all cursor-pointer border-0 flex items-center justify-center gap-1.5 relative z-10"
              >
                Ask AI PM <Sparkles className="w-3.5 h-3.5 text-[#12251C]" />
              </button>
            </div>

            {/* Widget 3: Today's Sprint progress ring */}
            <div className="bg-white border border-[#D9D2BF] p-5 rounded-2xl shadow-xs text-left min-h-[140px] flex items-center">
              <div className="flex justify-between items-center gap-4 w-full">
                <div className="flex flex-col items-center">
                  <span className="text-[12px] font-bold text-[#12251C] mb-2 leading-none block font-sans">Sprint Progress</span>
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <svg className="w-16 h-16 transform -rotate-90">
                      <circle cx="32" cy="32" r="26" className="stroke-[#EBE5D2]" strokeWidth="5" fill="transparent" />
                      <circle cx="32" cy="32" r="26" className="stroke-[#1F4A38]" strokeWidth="5" fill="transparent"
                        strokeDasharray={2 * Math.PI * 26}
                        strokeDashoffset={2 * Math.PI * 26 * (1 - activeProject.progress / 100)}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute text-center font-sans">
                      <span className="text-[13px] font-sans font-bold text-[#12251C] block leading-none">{activeProject.progress}%</span>
                      <span className="text-[7.5px] text-[#5F8F6B] block uppercase font-bold tracking-wider mt-0.5">Progress</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 space-y-1.5 text-[11px] font-sans">
                  <div className="flex items-center justify-between border-b border-[#D9D2BF]/40 pb-1">
                    <span className="text-[#5F8F6B] font-medium">Tasks Done</span>
                    <span className="font-bold text-[#1F4A38]">{completedTasks}/{totalTasks}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#D9D2BF]/40 pb-1">
                    <span className="text-[#5F8F6B] font-medium">Health</span>
                    <span className={`font-bold ${health.color}`}>{health.label}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#5F8F6B] font-medium">Overdue</span>
                    <span className="font-bold text-[#DC2626] text-[10px]">{delayedTasks} tasks</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Overdue/Pending alert warning */}
          {delayedTasks > 0 && (
            <div className="bg-[#FEF9E6] border border-[#F2C230]/60 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div className="flex gap-2">
                <AlertTriangle className="w-5 h-5 text-[#B45309] shrink-0" />
                <p className="text-[12.5px] text-[#12251C] font-medium text-left">
                  Sprint progress is bottlenecked! There are <span className="font-bold text-[#B45309]">{delayedTasks}</span> delayed task(s) past the deadline.
                </p>
              </div>
              <button
                onClick={() => alert("Alert reminders sent to teammates regarding overdue sprint tasks! 🔔")}
                className="px-4 py-2 bg-[#1F4A38] hover:bg-[#16382A] text-[#F4F0E4] rounded-xl text-[11.5px] font-bold transition-all cursor-pointer shadow-xs border-0"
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
                  <h4 className="text-[14px] font-sans font-bold text-[#12251C]">Sprint Tasks Pipeline</h4>
                  <span className="text-[11.5px] text-[#5F8F6B] font-normal">Select a task to update status & view checklist</span>
                </div>

                <div className="space-y-3.5">
                  {activeProject.tasks.length === 0 ? (
                    <div className="text-center py-8 border border-dashed border-[#D9D2BF] rounded-2xl text-[#5F8F6B] text-[12.5px] bg-white">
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
                          className="bg-white border border-[#D9D2BF] p-4.5 rounded-2xl flex flex-col justify-between gap-3.5 transition-all shadow-xs hover:border-[#1F4A38]/40 cursor-pointer text-left"
                        >
                          {/* Upper row: title, priority, status */}
                          <div className="flex items-start justify-between gap-3 text-left min-w-0">
                            <div className="flex items-center gap-3 min-w-0">
                              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                                isCompleted
                                  ? "bg-[#E8F5E9] text-[#2E7D32]"
                                  : "bg-[#F4F0E4] text-[#1F4A38]"
                              }`}>
                                <CheckSquare className="w-5 h-5" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <span className={`text-[14px] font-sans font-bold block break-words whitespace-normal ${
                                  isCompleted ? "text-[#2E7D32] line-through" : "text-[#12251C]"
                                }`}>{task.title}</span>
                                <span className="text-[11px] font-normal leading-none block mt-1 text-[#5F8F6B]">
                                  Category: {task.category} · Assignee: {task.assignedTo || "Unassigned"}
                                </span>
                              </div>
                            </div>

                            <div className="text-right flex flex-col items-end gap-1.5">
                              <span className={`text-[9.5px] font-bold px-2 py-0.5 rounded-full ${getPriorityColor(task.priority)}`}>
                                {task.priority}
                              </span>
                              <span className={`text-[10px] block font-bold ${
                                isCompleted ? "text-[#2E7D32]" : "text-[#5F8F6B]"
                              }`}>{task.status}</span>
                            </div>
                          </div>

                          {/* Mid row: subtask checklist progress bar */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-[10px] font-semibold text-[#5F8F6B]">
                              <span>Subtasks Completion</span>
                              <span>{checkedSubtasks}/{totalSubtasks} ({checklistPct}%)</span>
                            </div>
                            <div className="w-full bg-[#EBE5D2] h-1.5 rounded-full overflow-hidden">
                              <motion.div
                                className={`h-full rounded-full ${
                                  isCompleted ? "bg-[#2E7D32]" : "bg-[#1F4A38]"
                                }`}
                                initial={{ width: 0 }}
                                animate={{ width: `${checklistPct}%` }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                              />
                            </div>
                          </div>

                          {/* Bottom row: messages indicator, date, cheers */}
                          <div className="flex items-center justify-between gap-4 pt-1 flex-wrap" onClick={(e) => e.stopPropagation()}>
                            <div className="text-[11px] text-[#5F8F6B] font-sans flex items-center gap-3">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5 text-[#5F8F6B]" />
                                Due {task.deadline}
                              </span>
                              {task.comments.length > 0 && (
                                <span className="flex items-center gap-1">
                                  <MessageSquare className="w-3.5 h-3.5 text-[#5F8F6B]" />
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
                                className="p-2 bg-[#FBF9F3] hover:bg-[#F4F0E4] border border-[#D9D2BF] text-rose-500 rounded-xl flex items-center justify-center cursor-pointer shadow-xs transition-all"
                                title="Cheer task progression!"
                              >
                                <Heart className="w-3.5 h-3.5 fill-current" />
                              </button>

                              {/* Trigger detail/update status view */}
                              <button
                                onClick={() => setSelectedTask(task)}
                                className="px-4 py-2 bg-[#1F4A38] hover:bg-[#16382A] text-[#F4F0E4] text-[11.5px] font-bold rounded-xl transition-all cursor-pointer border-0 shadow-xs"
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
              <div className="p-5 bg-[#FBF9F3] border border-[#D9D2BF] rounded-2xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 relative overflow-hidden">
                <div className="flex items-center gap-4 text-left">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#D9D2BF] flex items-center justify-center shadow-xs shrink-0 text-[#1F4A38]">
                    <Smile className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <p className="text-[13.5px] font-sans font-bold text-[#12251C]">Daily Sprint Standups Log</p>
                    <p className="text-[11px] text-[#5F8F6B] mt-0.5">Sync daily milestones and report active blockers instantly.</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const txt = prompt("Enter your daily standup description (e.g. Completed Auth routing, working on Redux store):");
                    if (txt) {
                      alert("Standup submitted successfully! +10 XP contribution points.");
                    }
                  }}
                  className="px-4 py-2 bg-[#1F4A38] hover:bg-[#16382A] text-[#F4F0E4] rounded-xl text-[12px] font-bold shadow-xs transition-all cursor-pointer border-0 shrink-0"
                >
                  Log Standup
                </button>
              </div>
            </div>

            {/* Right Column: Weekly Activity chart & members listings */}
            <div className="space-y-6">
              
              {/* Recharts Area Chart spline */}
              <div className="bg-white border border-[#D9D2BF] p-5 rounded-2xl shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[#1F4A38]" />
                    <span className="font-sans font-bold text-[14px] text-[#12251C]">Weekly Activity</span>
                  </div>
                  <span className="text-[9.5px] text-[#1F4A38] font-bold uppercase tracking-wider bg-[#F4F0E4] px-2 py-0.5 rounded leading-none">
                    TASKS DONE
                  </span>
                </div>

                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={getChartData()} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorActivityProject" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#1F4A38" stopOpacity={0.35}/>
                          <stop offset="95%" stopColor="#1F4A38" stopOpacity={0.0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="name" stroke="#5F8F6B" fontSize={9.5} tickLine={false} axisLine={false} />
                      <YAxis stroke="#5F8F6B" fontSize={9.5} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: "#FFFFFF", 
                          borderColor: "#D9D2BF", 
                          borderRadius: "12px", 
                          fontSize: "11px", 
                          color: "#12251C",
                          fontFamily: "Inter" 
                        }} 
                      />
                      <Area type="monotone" dataKey="count" stroke="#1F4A38" strokeWidth={2.5} fillOpacity={1} fill="url(#colorActivityProject)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Project Members Status */}
              <div className="bg-white border border-[#D9D2BF] p-5 rounded-2xl shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-[#D9D2BF]/40 pb-2">
                  <span className="font-sans font-bold text-[14px] text-[#12251C]">Active Team Members</span>
                  <span className="text-[10px] text-[#5F8F6B] font-bold">{activeProject.members.length} Members</span>
                </div>
                
                <div className="space-y-2.5">
                  {activeProject.members.map((name) => {
                    const scoreObj = contributionLeaderboard.find((l) => l.name === name) || { score: 120, completed: 1 };
                    const submitted = standups.some((s) => s.name === name);

                    return (
                      <div 
                        key={name}
                        className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                          submitted
                            ? "bg-[#FBF9F3] border-[#D9D2BF]"
                            : "bg-[#FBF9F3]/60 border-[#D9D2BF]/60"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 text-left">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-[11px] border ${
                            submitted
                              ? "bg-[#E8F5E9] border-[#2E7D32] text-[#2E7D32]"
                              : "bg-[#F4F0E4] border-[#D9D2BF] text-[#5F8F6B]"
                          }`}>
                            {name[0].toUpperCase()}
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-[12px] font-bold text-[#12251C] block leading-none">{name}</span>
                            <span className="text-[9.5px] text-[#5F8F6B] block leading-none mt-0.5">{scoreObj.score} pts · {scoreObj.completed} tasks done</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {!submitted && name !== user?.name && (
                            <button
                              onClick={() => alert(`Standup reminder nudge notification sent to ${name}! 🔔`)}
                              className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg text-[9.5px] font-bold uppercase transition-all cursor-pointer border border-rose-200 flex items-center gap-1"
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
              <div className="p-5 bg-[#FBF9F3] border border-[#D9D2BF] rounded-2xl flex flex-col items-center justify-center text-center space-y-2 min-h-[130px]">
                <div className="text-[15px] font-serif font-bold text-[#12251C] tracking-wide">COLLABORATE. PLAN. WIN.</div>
                <p className="text-[11px] text-[#5F8F6B] leading-relaxed max-w-[200px]">Log standups, write unit tests, and help your team win the sprint challenge!</p>
                <div className="text-3xl animate-bounce pt-1">🚀</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab Render: Chat */}
      {activeTab === "chat" && (
        <div className="bg-white border border-[#D9D2BF] rounded-2xl flex flex-col h-[480px] shadow-xs">
          {/* Header */}
          <div className="p-4 border-b border-[#D9D2BF]/50 flex items-center gap-2 text-left">
            <MessageSquare className="w-4.5 h-4.5 text-[#1F4A38]" />
            <span className="font-sans font-bold text-[14px] text-[#12251C]">Project Lounge Chat</span>
          </div>
          
          {/* Messages feed */}
          <div className="flex-1 overflow-y-auto no-scrollbar p-5 space-y-4">
            {(!activeProject.chat || activeProject.chat.length === 0) ? (
              <div className="text-center text-[#5F8F6B] text-[12px] py-12">No messages. Start the project sync discussion!</div>
            ) : (
              (activeProject.chat || []).map((chat: any, idx: number) => {
                const isCurrentUser = chat.user === user?.name;
                const chatTime = chat.time ? new Date(chat.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Just now";
                return (
                  <div key={idx} className={`flex items-start gap-2.5 ${isCurrentUser ? "flex-row-reverse" : ""}`}>
                    <div className="w-7 h-7 rounded-full bg-[#F4F0E4] text-[#1F4A38] border border-[#D9D2BF] flex items-center justify-center text-[10.5px] font-bold shrink-0">
                      {chat.user[0]}
                    </div>
                    <div className={`space-y-0.5 max-w-[70%] ${isCurrentUser ? "text-right" : ""}`}>
                      <div className="flex items-center gap-1.5 justify-start text-[11px] font-semibold text-[#5F8F6B]">
                        <span>{chat.user}</span>
                        <span>·</span>
                        <span className="text-[9.5px] font-normal">{chatTime}</span>
                      </div>
                      <div 
                        className={`p-3 rounded-2xl text-[12.5px] leading-relaxed text-left inline-block ${
                          isCurrentUser
                            ? "bg-[#1F4A38] text-[#F4F0E4] rounded-tr-none"
                            : "bg-[#FBF9F3] text-[#12251C] border border-[#D9D2BF] rounded-tl-none"
                        }`}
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
          <form onSubmit={handleSendChat} className="p-3 border-t border-[#D9D2BF]/50 flex gap-2">
            <input
              type="text"
              placeholder={`Message project ${activeProject.name}...`}
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              className="flex-1 bg-[#FBF9F3] border border-[#D9D2BF] rounded-xl px-3.5 py-2 text-[12.5px] focus:outline-none focus:border-[#1F4A38] text-[#12251C]"
            />
            <button
              type="submit"
              className="px-4 bg-[#1F4A38] hover:bg-[#16382A] text-[#F4F0E4] rounded-xl text-[12px] font-bold cursor-pointer transition-colors shadow-xs border-0"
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
            <div className="bg-white border border-[#D9D2BF] p-6 rounded-2xl shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Bot className="w-5 h-5 text-[#1F4A38] shrink-0" />
                  <span className="font-sans font-bold text-[14px] text-[#12251C]">AI Project Advisor</span>
                </div>
                <span className="text-[9.5px] font-bold tracking-wider text-[#2E7D32] bg-[#E8F5E9] px-2.5 py-0.5 rounded-full">
                  Active
                </span>
              </div>

              <div className="p-4 bg-[#FBF9F3] border border-[#D9D2BF] rounded-xl text-[12.5px] leading-relaxed text-[#12251C] space-y-2 text-left">
                <p className="font-semibold text-[#12251C]">
                  {twinInsight ? twinInsight.insight.replace(/habit/gi, "sprint task").replace(/GoalPod/gi, "Project Workspace") : `"Sprint velocity is stable. Rahul is assigned to Backend modules but has two bottlenecking tasks. Shift priority configurations."`}
                </p>
                <p className="text-[#5F8F6B] text-[11px]">
                  {twinInsight ? twinInsight.detail.replace(/check-in/gi, "sprint commits") : "Velocity projections indicate release timeline consistency at 88%."}
                </p>
              </div>

              <button
                onClick={() => alert(`Sprint Allocator: Task allocations and critical deadlines optimized successfully!`)}
                className="w-full py-2.5 border border-[#1F4A38] text-[#1F4A38] hover:bg-[#F4F0E4] text-[12px] font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 bg-transparent"
              >
                <Sparkles className="w-4 h-4 text-[#1F4A38]" />
                Optimize Backlog Assignments
              </button>
            </div>

            {/* AI Retrospective reflections */}
            <div className="bg-white border border-[#D9D2BF] p-6 rounded-2xl shadow-xs space-y-4">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-5 h-5 text-[#1F4A38] shrink-0" />
                <span className="font-sans font-bold text-[14px] text-[#12251C]">Sprint Retrospective reflection</span>
              </div>

              <div className="space-y-3 text-left">
                <div className="flex justify-between items-center text-[12.5px]">
                  <span className="text-[#5F8F6B] font-medium">Sprint Completion Rate:</span>
                  <span className="font-bold text-[#2E7D32]">75%</span>
                </div>
                <div className="text-[12.5px] leading-relaxed text-[#5F8F6B] font-normal">
                  Your project team has completed 75% committed sprint tasks. Backlog velocity is stable. Review bottlenecks typically build on Thursdays as documentation requirements compound.
                </div>
              </div>

              <button
                onClick={() => alert(`Advisory suggestions:\n- Setup reminder alerts for review approvals on Wednesday evenings.\n- Support Aman on Presentation tasks.\n- Clean up documentation dependencies before Friday release.`)}
                className="w-full py-2.5 bg-white text-[#12251C] hover:bg-[#FBF9F3] text-[12px] font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 border border-[#D9D2BF]"
              >
                View PM Suggestions
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Column: AI Sprint Quest Challenge */}
          <div>
            <div className="bg-white border border-[#D9D2BF] p-6 rounded-2xl shadow-xs space-y-4 h-full flex flex-col justify-between">
              <div className="space-y-4 text-left">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Trophy className="w-5 h-5 text-[#F2C230] shrink-0" />
                    <span className="font-sans font-bold text-[14px] text-[#12251C]">AI Sprint Quest</span>
                  </div>
                  <span className="text-[10px] font-bold text-[#12251C] bg-[#FEF9E6] border border-[#F2C230]/40 px-2.5 py-0.5 rounded-full">
                    +200 XP
                  </span>
                </div>

                <div className="space-y-2">
                  <h5 className="text-[13.5px] font-bold text-[#12251C]">The Zero-Overdue Sprint</h5>
                  <p className="text-[12.5px] text-[#5F8F6B] leading-relaxed">
                    Successfully complete all active, backlogged, and review-pending sprint tasks without letting any milestone run past its due date.
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex justify-between items-center text-[11px] font-semibold text-[#5F8F6B] border-t border-[#D9D2BF]/40 pt-3">
                  <span>Difficulty: Hard</span>
                  <span>Ends: Aug 21, 2026</span>
                </div>

                <button
                  onClick={() => alert("Sprint Quest Accepted! Work collaboratively and win.")}
                  className="w-full py-2.5 bg-[#F2C230] hover:bg-[#dfb128] text-[#12251C] rounded-xl text-[12px] font-bold transition-all cursor-pointer shadow-xs border-0"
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
              className="fixed inset-0 bg-[#12251C]/40 backdrop-blur-xs"
              onClick={() => setSelectedTask(null)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-2xl bg-white border border-[#D9D2BF] rounded-2xl p-6 flex flex-col max-h-[85vh] relative z-[9999] shadow-2xl overflow-hidden animate-fade-in"
            >
              <div className="flex flex-col h-full overflow-y-auto no-scrollbar pr-1">
                
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-[#D9D2BF]/50">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#5F8F6B] font-sans">Task Details</span>
                  <button onClick={() => setSelectedTask(null)} className="p-1 hover:bg-[#F4F0E4] rounded-lg cursor-pointer text-[#5F8F6B]">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="py-6 space-y-6 flex-1 text-left">
                  {/* Title & Description with icon */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#F4F0E4] text-[#1F4A38] flex items-center justify-center shrink-0">
                      <CheckSquare className="w-6 h-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[20px] font-serif font-bold text-[#12251C] leading-snug">
                        {selectedTask.title}
                      </h3>
                      <p className="text-[#5F8F6B] text-[13px] leading-relaxed mt-2 font-sans font-normal">
                        {selectedTask.description || "No description provided."}
                      </p>
                    </div>
                  </div>

                  {/* Task Settings Grid (2 columns on mobile, 4 columns on desktop/tablet) */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-[12.5px] border-t border-b border-[#D9D2BF]/50 py-4 font-medium text-[#5F8F6B]">
                    <div>
                      <span className="block text-[11px] text-[#5F8F6B] uppercase tracking-wider font-bold mb-1">Assignee</span>
                      <span className="text-[#12251C] font-semibold">{selectedTask.assignedTo || "Unassigned"}</span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#5F8F6B] uppercase tracking-wider font-bold mb-1">Deadline</span>
                      <span className="text-[#12251C] font-semibold">{selectedTask.deadline || "No deadline"}</span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#5F8F6B] uppercase tracking-wider font-bold mb-1">Category</span>
                      <span className="text-[#12251C] font-semibold">{selectedTask.category || "General"}</span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#5F8F6B] uppercase tracking-wider font-bold mb-1">XP Reward</span>
                      <span className="text-[#2E7D32] font-bold">+{selectedTask.xpReward || 20} XP</span>
                    </div>
                  </div>

                  {/* Priority & Status picker */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="block text-[11px] text-[#5F8F6B] uppercase tracking-wider font-bold mb-2">Priority</span>
                      <div className="flex items-center gap-2">
                        <span className={`w-3.5 h-3.5 rounded-full ${
                          selectedTask.priority === "Critical" ? "bg-[#DC2626]" : selectedTask.priority === "High" ? "bg-[#D97706]" : "bg-[#2E7D32]"
                        }`} />
                        <span className="text-[#12251C] font-bold text-[13px]">{selectedTask.priority || "Medium"}</span>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#5F8F6B] uppercase tracking-wider font-bold mb-2">Update Status</label>
                      <select
                        value={selectedTask.status}
                        onChange={(e) => {
                          const newStat = e.target.value as Task["status"];
                          updateTaskStatus(activeProject.id, selectedTask.id, newStat);
                          setSelectedTask({ ...selectedTask, status: newStat });
                        }}
                        className="w-full bg-[#FBF9F3] border border-[#D9D2BF] rounded-xl px-3 py-2 text-[13px] font-semibold text-[#12251C] focus:outline-none focus:border-[#1F4A38]"
                      >
                        {["Backlog", "To Do", "In Progress", "Review", "Testing", "Done"].map((statusVal) => (
                          <option key={statusVal} value={statusVal}>{statusVal}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Checklist Subtasks */}
                  <div className="space-y-3">
                    <span className="block text-[11px] text-[#5F8F6B] uppercase tracking-wider font-bold">Subtasks Checklist</span>
                    <div className="space-y-2">
                      {(selectedTask.checklist || []).map((chk, index) => (
                        <label 
                          key={index} 
                          className="flex items-center gap-2.5 text-[12.5px] cursor-pointer text-[#12251C]"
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
                            className="rounded border-[#D9D2BF] text-[#1F4A38] focus:ring-[#1F4A38] w-4.5 h-4.5 cursor-pointer"
                          />
                          <span className={chk.completed ? "line-through text-[#5F8F6B]/60 font-medium" : "font-medium text-[#12251C]"}>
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
                        className="flex-1 bg-[#FBF9F3] border border-[#D9D2BF] rounded-xl px-3.5 py-2 text-[12.5px] focus:outline-none focus:border-[#1F4A38] text-[#12251C]"
                      />
                      <button type="submit" className="px-4 bg-[#1F4A38] hover:bg-[#16382A] text-[#F4F0E4] rounded-xl text-[12.5px] font-bold cursor-pointer border-0">
                        Add
                      </button>
                    </form>
                  </div>

                  {/* Comments Box */}
                  <div className="space-y-4 pt-4 border-t border-[#D9D2BF]/50">
                    <span className="block text-[11px] text-[#5F8F6B] uppercase tracking-wider font-bold">Comments ({(selectedTask.comments || []).length})</span>
                    
                    {/* Add Comment */}
                    <form onSubmit={handleAddComment} className="flex gap-2 items-center">
                      <div className="w-8 h-8 rounded-full bg-[#F4F0E4] text-[#1F4A38] flex items-center justify-center font-bold text-[11px] shrink-0">
                        {(user?.name || "User")[0]}
                      </div>
                      <input
                        type="text"
                        placeholder="Add a comment..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        className="flex-1 bg-[#FBF9F3] border border-[#D9D2BF] rounded-xl px-3.5 py-2 text-[12.5px] focus:outline-none focus:border-[#1F4A38] text-[#12251C]"
                      />
                      <button type="submit" className="px-4 py-2 bg-[#1F4A38] hover:bg-[#16382A] text-[#F4F0E4] rounded-xl text-[12.5px] font-bold cursor-pointer shrink-0 border-0 flex items-center justify-center">
                        Send
                      </button>
                    </form>

                    {/* Comments list feed */}
                    <div className="space-y-3 max-h-48 overflow-y-auto no-scrollbar pr-1">
                      {(selectedTask.comments || []).map((c, i) => (
                        <div key={i} className="flex gap-2.5 text-[12px] bg-[#FBF9F3] p-2.5 rounded-xl border border-[#D9D2BF]">
                          <div className="w-6 h-6 rounded-full bg-[#F4F0E4] text-[#1F4A38] flex items-center justify-center font-bold text-[10px] shrink-0">
                            {c.user ? c.user[0] : "U"}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 font-bold text-[#5F8F6B] text-[10.5px]">
                              <span>{c.user || "User"}</span>
                              <span>·</span>
                              <span className="font-normal text-[9.5px]">{c.date || "Just now"}</span>
                            </div>
                            <p className="text-[#12251C] leading-relaxed font-medium mt-0.5">{c.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Footer with Created/Updated info */}
                <div className="pt-4 border-t border-[#D9D2BF]/50 text-[10.5px] text-[#5F8F6B] flex justify-between">
                  <span>Activity: {selectedTask.lastActivity || "Created recently"}</span>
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
