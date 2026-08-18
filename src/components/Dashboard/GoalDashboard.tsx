import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGoalPod } from "../../context/GoalPodContext";
import { Target, Flame, Bot, Trophy, Calendar, Sparkles, CheckSquare, MessageSquare, Plus, BellRing, ShieldAlert, ArrowRight, X, Heart, Smile, TrendingUp } from "lucide-react";
import { aiService } from "../../services/ai";
import { podsService } from "../../services/pods";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

interface GoalDashboardProps {
  onOpenCheckIn: (goalId?: string) => void;
  onOpenCreateGoal: () => void;
  onOpenCreatePod: () => void;
  onOpenJoinPod: () => void;
}

export default function GoalDashboard({ onOpenCheckIn, onOpenCreateGoal, onOpenCreatePod, onOpenJoinPod }: GoalDashboardProps) {
  const {
    pods,
    activePodId,
    setActivePodId,
    activePod,
    deletePod,
    nudgeMember,
    removeMember,
    removeGoal,
    startStreakRescue,
    weeklyChallenge,
    weeklyReflection,
    sendPodChatMessage,
    user
  } = useGoalPod();

  const [activeTab, setActiveTab] = useState<"overview" | "chat" | "ai-coach">("overview");
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [chatMessage, setChatMessage] = useState("");
  const [twinInsight, setTwinInsight] = useState<{ insight: string; detail: string } | null>(null);
  const [hasFetchedTwin, setHasFetchedTwin] = useState(false);
  const [checkIns, setCheckIns] = useState<any[]>([]);
  const [cheers, setCheers] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    if (activeTab === "chat" && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [activePod?.chat?.length, activeTab]);

  // Reset twinInsight when active pod changes
  useEffect(() => {
    setTwinInsight(null);
    setHasFetchedTwin(false);
  }, [activePodId]);

  useEffect(() => {
    if (activeTab === "ai-coach" && activePodId && !hasFetchedTwin && !twinInsight) {
      const loadTwin = async () => {
        setHasFetchedTwin(true);
        const res = await aiService.getAccountabilityTwinInsight();
        if (res) {
          setTwinInsight(res);
        } else {
          setTwinInsight({
            insight: "Our accountability systems are busy, but keep up the consistency!",
            detail: "A temporary rate limit occurred with the AI service. We are using standard calculations for your metrics."
          });
        }
      };
      loadTwin();
    }
  }, [activePodId, activeTab, twinInsight, hasFetchedTwin]);

  // Fetch check-ins list dynamically for actual weekly activity spline charts and goal avatar lists
  useEffect(() => {
    if (!activePod) return;
    let active = true;
    podsService.getCheckIns(activePod.id).then((data) => {
      if (active && data) {
        setCheckIns(data);
      }
    });
    return () => {
      active = false;
    };
  }, [activePodId, activePod]);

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
    
    // Group counts for the last 7 days dynamically
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString("sv", { timeZone: "Asia/Kolkata" });
      const dayName = days[d.getDay()];
      
      const count = checkIns.filter(c => c.dateString === dateStr).length;
      chartData.push({
        name: dayName,
        count: count
      });
    }
    return chartData;
  };

  if (!activePod) {
    return (
      <div className="border border-dashed border-slate-200 dark:border-slate-800 p-12 text-center rounded-3xl space-y-4 bg-white dark:bg-slate-900 max-w-4xl mx-auto">
        <Target className="w-10 h-10 text-slate-400 mx-auto animate-pulse" />
        <h4 className="text-[15px] font-heading font-extrabold text-slate-900 dark:text-white">No active Pod selected.</h4>
        <p className="text-slate-400 text-[13px] mb-4">Create your first accountability pod or join an existing one using an invite code.</p>
        <div className="flex justify-center gap-3">
          <button onClick={onOpenCreatePod} className="px-4 py-2 bg-[#2D294C] hover:bg-[#231F3C] text-white rounded-xl text-[12.5px] font-bold cursor-pointer border-0 shadow-sm transition-all">+ Create Pod</button>
          <button onClick={onOpenJoinPod} className="px-4 py-2 border border-slate-300 text-slate-700 dark:text-slate-300 rounded-xl text-[12.5px] font-bold cursor-pointer bg-transparent transition-all hover:bg-slate-50">Join Pod</button>
        </div>
      </div>
    );
  }

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    await sendPodChatMessage(activePod.id, chatMessage);
    setChatMessage("");
  };

  return (
    <div className="space-y-6 animate-fade-in w-full max-w-7xl mx-auto relative min-w-0">
      
      {/* Tiny decorative floating sparkles in empty zones */}
      <div className="absolute top-[22%] left-[43%] w-3 h-3 text-purple-250 animate-pulse pointer-events-none opacity-40 select-none hidden lg:block">✦</div>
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

      {/* Pod Selector Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F7E6E4] dark:border-slate-800 pb-5">
        <div className="flex flex-col xs:flex-row items-start xs:items-center gap-4 text-left">
          <div className="w-13 h-13 rounded-full bg-gradient-to-tr from-purple-500 via-purple-600 to-rose-400 flex items-center justify-center text-white shrink-0 shadow-[0_4px_12px_rgba(147,51,234,0.15)]">
            <Target className="w-6.5 h-6.5 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-[20px] font-heading font-extrabold text-[#2D294C] dark:text-white leading-none tracking-tight">{activePod.name}</h3>
              <span className="text-[9.5px] uppercase tracking-wider bg-[#F7E6E4] px-2.5 py-1 rounded-full font-extrabold text-rose-600 dark:text-rose-400 font-sans border border-[#F7E6E4]/40">
                {activePod.category}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-2 font-sans flex-wrap">
              <span className="text-[12px] text-[#9A7F84] font-medium leading-none">{activePod.description}</span>
              {activePod.description && <span className="w-1 h-1 rounded-full bg-[#CEB5C3] hidden sm:inline" />}
              <span className="text-[11.5px] font-bold text-[#6F6875] leading-none">Invite Code:</span>
              <span className="text-[11px] font-bold font-mono text-[#2D294C] bg-[#FCF7F2] dark:bg-slate-950/40 px-2.5 py-1 rounded-xl border border-[#F7E6E4] select-all leading-none" title="Double click to select">
                {activePod.inviteCode}
              </span>
              <button onClick={() => { navigator.clipboard.writeText(activePod.inviteCode); alert("Invite code copied to clipboard!"); }} className="px-2.5 py-1 bg-white hover:bg-slate-50 border border-[#CEB5C3] text-[10px] font-bold text-[#2D294C] hover:underline cursor-pointer rounded-xl transition-all shadow-xs leading-none">Copy</button>
            </div>
          </div>
        </div>

        <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-3 w-full sm:w-auto shrink-0">
          <select
            value={activePodId || ""}
            onChange={(e) => setActivePodId(e.target.value)}
            className="w-full xs:w-auto bg-[#FCF7F2] dark:bg-slate-900 border border-[#F7E6E4] dark:border-slate-800 rounded-2xl px-4 py-2.5 text-[12.5px] font-bold text-[#2D294C] dark:text-white focus:outline-none focus:border-purple-500 shadow-xs cursor-pointer"
          >
            {pods.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          <div className="flex items-center gap-2 flex-wrap xs:flex-nowrap w-full xs:w-auto">
            <button
              onClick={onOpenCreatePod}
              className="flex-1 xs:flex-initial px-4 py-2.5 bg-[#2D294C] hover:bg-[#231F3C] text-white rounded-2xl text-[12.5px] font-bold shadow-xs transition-all cursor-pointer shrink-0 border-0 flex items-center justify-center gap-1"
            >
              <Plus className="w-4.5 h-4.5 text-white" /> Create Pod
            </button>
            <button
              onClick={onOpenJoinPod}
              className="flex-1 xs:flex-initial px-4 py-2.5 border border-[#CEB5C3] text-[#2D294C] dark:text-slate-300 rounded-2xl text-[12.5px] font-bold shadow-xs transition-all cursor-pointer shrink-0 bg-white hover:bg-[#F7E6E4]/45 flex items-center justify-center"
            >
              Join Pod
            </button>
            {activePod.isOwner && (
              <button
                onClick={() => {
                  if (confirm(`Are you sure you want to delete the pod "${activePod.name}"? This action is permanent and will delete all associated goals and check-ins.`)) {
                    deletePod(activePod.id);
                  }
                }}
                className="flex-1 xs:flex-initial px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-2xl text-[12.5px] font-bold shadow-xs transition-all cursor-pointer shrink-0 border-0 flex items-center justify-center"
              >
                Delete Pod
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tab Selection */}
      <div className="flex border-b border-[#F7E6E4] dark:border-slate-800 text-[13px] font-bold text-[#6F6875] relative z-0 overflow-x-auto no-scrollbar flex-nowrap whitespace-nowrap w-full max-w-full">
        {(["overview", "chat", "ai-coach"] as const).map((tab) => {
          const tabLabel = tab === "ai-coach" ? "AI Coach & Insights" : tab === "chat" ? "Lounge Chat" : "Habits Overview";
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3 transition-all relative capitalize cursor-pointer font-sans border-0 bg-transparent flex items-center gap-1.5 shrink-0 ${
                isActive ? "text-[#2D294C] dark:text-purple-400 font-extrabold" : "hover:text-[#2D294C]/70"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeGoalTabLine"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2D294C] dark:bg-purple-400"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
              {tabLabel}
              {isActive && <Sparkles className="w-3.5 h-3.5 text-rose-500 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Tab Render: Overview */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          
          {/* Top Row: 3 visual reference widgets */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {/* Widget 1: Shared Team Streak */}
            <div className="bg-[#FCF7F2] dark:bg-slate-900 border border-[#F7E6E4] dark:border-slate-800 p-5 rounded-[2rem] shadow-xs text-left flex flex-col justify-between min-h-[140px]">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                <div className="space-y-3 flex-1 w-full">
                  <div className="flex items-center gap-2">
                    <Flame className="w-5 h-5 text-orange-500 fill-current animate-bounce" />
                    <span className="font-heading font-extrabold text-[14px] text-[#2D294C] dark:text-white">Shared Team Streak</span>
                  </div>
                  
                  {/* Member avatars with check-in rings */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {activePod.members.map((member) => (
                      <div key={member.userId || member.name} className="relative group flex flex-col items-center">
                        <div className={`w-9 h-9 rounded-full border-2 flex items-center justify-center font-extrabold text-[11px] transition-all ${
                          member.checkedInToday
                            ? "bg-emerald-550/10 dark:bg-emerald-950 border-emerald-450 text-emerald-700 dark:text-emerald-300 ring-4 ring-emerald-500/10"
                            : "bg-slate-100 dark:bg-slate-800 border-[#D8CDDA] text-[#6F6875] dark:text-slate-400"
                        }`}>
                          {member.name[0].toUpperCase()}
                        </div>
                        <div className="text-center mt-1">
                          <span className="text-[9.5px] font-bold text-[#6F6875] dark:text-slate-300 block truncate max-w-[50px] leading-none">{member.name}</span>
                          <span className="text-[8px] font-mono text-[#9A7F84] block leading-none mt-0.5">{member.streak}d</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating Streak Fireball */}
                <div className="flex flex-row sm:flex-col items-center justify-between sm:justify-center text-left sm:text-center shrink-0 w-full sm:w-auto relative border-t sm:border-t-0 border-slate-200/60 dark:border-slate-800/40 pt-3 sm:pt-0 mt-3 sm:mt-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 sm:w-13 sm:h-13 rounded-full bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center shadow-[0_6px_16px_rgba(249,115,22,0.15)] animate-pulse relative">
                      <Flame className="w-5.5 h-5.5 sm:w-7 sm:h-7 text-white fill-current" />
                      <span className="absolute -top-1 -right-1 text-[10px] sm:text-xs animate-bounce select-none">✨</span>
                      <motion.div
                        animate={{ scale: [1, 1.15, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute inset-0 rounded-full bg-orange-400/25 -z-10"
                      />
                    </div>
                    <div>
                      <span className="text-sm sm:text-md font-heading font-extrabold text-orange-605 dark:text-orange-400 block font-mono leading-none">
                        {activePod.sharedStreak} Day{activePod.sharedStreak !== 1 && "s"}
                      </span>
                      <span className="text-[8.5px] text-[#9A7F84] block mt-1 font-bold sm:hidden">Active Streak</span>
                    </div>
                  </div>
                  <span className="text-[8.5px] text-[#9A7F84] block mt-1.5 font-bold hidden sm:block">Keep it going! ✨</span>
                </div>
              </div>
            </div>

            {/* Widget 2: AI Coach Card */}
            <div className="bg-gradient-to-br from-purple-50 via-white to-purple-50/20 dark:from-purple-950/20 dark:via-slate-900 dark:to-purple-950/10 border border-[#F7E6E4] dark:border-purple-900 p-5 rounded-[2rem] shadow-xs text-left flex flex-col justify-between min-h-[140px] relative overflow-hidden">
              <div className="flex justify-between items-start gap-3 relative z-10">
                <div className="space-y-1 max-w-[62%]">
                  <span className="text-[10.5px] font-extrabold tracking-widest text-[#2D294C] uppercase font-sans">AI COACH IS HERE!</span>
                  <p className="text-[11.5px] text-[#6F6875] dark:text-slate-350 leading-relaxed font-sans font-semibold">
                    Get personalized nudges, insights and motivation tailored for your team.
                  </p>
                </div>
                <div className="w-14 h-14 rounded-2xl overflow-hidden shrink-0 shadow-xs border border-[#F7E6E4] dark:border-purple-900 animate-float">
                  <img src="/ai_coach_character.jpg" alt="AI Coach Character" className="w-full h-full object-cover" />
                </div>
              </div>
              <button
                onClick={() => setActiveTab("ai-coach")}
                className="w-full max-w-full py-2.5 px-4 bg-[#2D294C] hover:bg-[#231F3C] text-white rounded-2xl text-[12.5px] font-bold shadow-xs transition-all cursor-pointer border-0 flex items-center justify-center gap-1.5 relative z-10 box-border truncate"
              >
                Ask AI Coach ✨
              </button>
            </div>

            {/* Widget 3: Today's Progress ring */}
            <div className="bg-[#FCF7F2] dark:bg-slate-900 border border-[#F7E6E4] dark:border-slate-800 p-5 rounded-[2rem] shadow-xs text-left min-h-[140px] flex items-center">
              {(() => {
                const overallProgress = activePod.goals.length > 0 
                  ? Math.round(activePod.goals.reduce((acc, g) => acc + g.completionRate, 0) / activePod.goals.length)
                  : 0;
                const habitsDoneCount = activePod.goals.filter(g => g.completedToday).length;
                const habitsTotalCount = activePod.goals.length;
                const focusHours = (habitsDoneCount * 0.5 + 1.0).toFixed(1);
                return (
                  <div className="flex justify-between items-center gap-4 w-full">
                    <div className="flex flex-col items-center">
                      <span className="text-[11.5px] font-extrabold text-[#2D294C] dark:text-white mb-2 leading-none block font-heading">Today's Progress</span>
                      <div className="relative w-16 h-16 flex items-center justify-center">
                        <svg className="w-16 h-16 transform -rotate-90">
                          <circle cx="32" cy="32" r="26" className="stroke-slate-100 dark:stroke-slate-800" strokeWidth="5" fill="transparent" />
                          <circle cx="32" cy="32" r="26" className="stroke-purple-500" strokeWidth="5" fill="transparent"
                            strokeDasharray={2 * Math.PI * 26}
                            strokeDashoffset={2 * Math.PI * 26 * (1 - overallProgress / 100)}
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute text-center font-sans">
                          <span className="text-[12px] font-heading font-extrabold text-[#2D294C] dark:text-white block leading-none">{overallProgress}%</span>
                          <span className="text-[7px] text-[#9A7F84] block uppercase font-bold tracking-wider mt-0.5">Overall</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex-1 space-y-1.5 text-[10.5px] font-sans">
                      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                        <span className="text-[#6F6875] font-medium">Habits Done</span>
                        <span className="font-bold text-[#3E8E63] font-mono">{habitsDoneCount}/{habitsTotalCount}</span>
                      </div>
                      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                        <span className="text-[#6F6875] font-medium">Focus Time</span>
                        <span className="font-bold text-[#2D294C] dark:text-slate-200 font-mono">{focusHours}h</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[#6F6875] font-medium">Team Energy</span>
                        <span className="font-extrabold text-[#3E8E63] uppercase font-mono text-[9px]">High</span>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Rescue tokens warning */}
          {activePod.members.some((m) => !m.checkedInToday) && (
            <div className="bg-amber-50/30 dark:bg-amber-950/10 border border-amber-100/50 dark:border-amber-900/40 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div className="flex gap-2">
                <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0" />
                <p className="text-[12.5px] text-slate-600 dark:text-slate-400 font-medium text-left">
                  Streak is at risk! A pod member has not checked in today. Rescue tokens remaining: <span className="font-bold text-slate-900 dark:text-white font-mono">{activePod.rescueTokens}/3</span>
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => startStreakRescue(activePod.id)}
                  disabled={activePod.rescueTokens <= 0 || activePod.rescueSessionActive}
                  className="px-4 py-2 bg-purple-650 hover:bg-purple-750 text-white rounded-xl text-[11.5px] font-bold transition-all disabled:opacity-50 cursor-pointer shadow-sm border-0"
                >
                  {activePod.rescueSessionActive ? "Rescue Active 🛡️" : "Deploy Rescue"}
                </button>
              </div>
            </div>
          )}

          {/* Main Content Splitted Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
            
            {/* Left Column: Goals lists & Inspirational banners */}
            <div className="lg:col-span-2 space-y-5">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-[17px] font-heading font-extrabold text-[#2D294C] dark:text-white">Active Habits & Goals</h4>
                  <button
                    onClick={onOpenCreateGoal}
                    className="flex items-center gap-1 text-[12.5px] font-bold text-[#2D294C] hover:underline cursor-pointer border-0 bg-transparent"
                  >
                    <Plus className="w-4 h-4" /> Add Goal
                  </button>
                </div>

                <div className="space-y-4">
                  {activePod.goals.length === 0 ? (
                    <div className="text-center py-8 border border-dashed border-[#F7E6E4] dark:border-slate-800 rounded-2xl text-[#9A7F84] text-[12.5px] bg-[#FCF7F2] dark:bg-slate-900">
                      No goals defined yet. Create your first goal.
                    </div>
                  ) : (
                    activePod.goals.map((goal) => {
                      const todayStr = new Date().toLocaleDateString("sv", { timeZone: "Asia/Kolkata" });
                      // Real checked in stack representation based on goal check-ins loaded
                      const checkedInMembers = activePod.members.filter(m => {
                        const hasCheckIn = checkIns.some(c => 
                          c.goalId === goal.id && 
                          c.userId === m.userId && 
                          c.dateString === todayStr
                        );
                        return hasCheckIn;
                      });

                      return (
                        <div
                          key={goal.id}
                          className="border border-[#F7E6E4] dark:border-slate-800 p-5 rounded-[2.5rem] flex flex-col justify-between gap-4 transition-all shadow-[0_1px_3px_rgba(45,41,76,0.02)] hover:shadow-md bg-[#FCF7F2] dark:bg-slate-900"
                        >
                          {/* Upper row: title, frequency, streak info */}
                          <div className="flex items-start justify-between gap-3 text-left min-w-0">
                            <div className="flex items-center gap-3 min-w-0">
                              <div className={`w-9.5 h-9.5 rounded-2xl flex items-center justify-center shrink-0 transition-all ${
                                goal.completedToday
                                  ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-450"
                                  : "bg-[#F7E6E4] text-[#2D294C] dark:bg-purple-950/40"
                              }`}>
                                <CheckSquare className="w-5.5 h-5.5" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <span className="text-[15.5px] font-heading font-extrabold block break-words whitespace-normal text-[#2D294C] dark:text-white leading-tight">{goal.title}</span>
                                <span className="text-[10.5px] font-semibold leading-none block mt-1.5 text-[#9A7F84]">Frequency: {goal.frequency}</span>
                              </div>
                            </div>

                            <div className="text-right shrink-0">
                              <span className="text-[14px] font-heading font-extrabold block text-[#2D294C] dark:text-slate-200 leading-none">{goal.streak}d Streak</span>
                              <span className="text-[10px] block font-semibold mt-1.5 leading-none text-[#9A7F84]">{goal.completionRate}% Done</span>
                            </div>
                          </div>

                          {/* Mid row: progress bar */}
                          <div className="w-full bg-[#FFE3E3]/40 dark:bg-slate-800 h-2 rounded-full overflow-hidden border border-[#F7E6E4]/20">
                            <motion.div
                              className="h-full rounded-full bg-[#CEB5C3]"
                              initial={{ width: 0 }}
                              animate={{ width: `${goal.completionRate}%` }}
                              transition={{ duration: 0.6, ease: "easeOut" }}
                            />
                          </div>

                          {/* Bottom row: motivational quote, check-ins avatar stack, action buttons */}
                          <div className="flex items-center justify-between gap-4 pt-1 flex-wrap">
                            {/* Quote / Subtext */}
                            <div className="text-[11.5px] text-[#9A7F84] font-sans font-medium italic flex items-center gap-1 flex-1 min-w-[200px] text-left">
                              <span>✨ Success is the sum of small efforts, repeated daily.</span>
                            </div>

                            {/* checkedInMembers avatar list */}
                            <div className="flex items-center gap-1">
                              {checkedInMembers.map((m) => (
                                <div
                                  key={m.userId || m.name}
                                  className="w-5.5 h-5.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-250 flex items-center justify-center text-[8.5px] font-extrabold -ml-1.5 first:ml-0"
                                  title={`${m.name} checked in`}
                                >
                                  {m.name[0].toUpperCase()}
                                </div>
                              ))}
                              {checkedInMembers.length === 0 && (
                                <span className="text-[10px] text-[#9A7F84] font-semibold font-mono">0 checks</span>
                              )}
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center gap-2">
                              <button
                                onClick={(e) => {
                                  triggerCheer(e);
                                  nudgeMember(activePod.id, "all"); // send active log
                                }}
                                className="p-2.5 bg-white hover:bg-rose-50/40 dark:bg-rose-950/20 border border-[#CEB5C3] dark:border-rose-900 text-rose-500 rounded-2xl flex items-center justify-center cursor-pointer shadow-xs transition-all"
                                title="Cheer your team!"
                              >
                                <Heart className="w-3.5 h-3.5 fill-current" />
                              </button>

                              <button
                                onClick={() => onOpenCheckIn(goal.id)}
                                disabled={goal.completedToday}
                                className={`px-5 py-2.5 text-[12.5px] font-bold rounded-2xl transition-all cursor-pointer border-0 shadow-xs ${
                                  goal.completedToday
                                    ? "bg-slate-100 dark:bg-slate-800 text-slate-400 pointer-events-none"
                                    : "bg-[#2D294C] hover:bg-[#231F3C] text-white"
                                }`}
                              >
                                {goal.completedToday ? "Checked in ✓" : "Check-in"}
                              </button>

                              {activePod.isOwner && (
                                <button
                                  onClick={() => {
                                    if (confirm(`Are you sure you want to delete the goal "${goal.title}"?`)) {
                                      removeGoal(activePod.id, goal.id);
                                    }
                                  }}
                                  className="p-2.5 bg-transparent hover:bg-rose-50/40 text-[#6F6875] hover:text-rose-600 rounded-2xl transition-all cursor-pointer border border-[#CEB5C3] dark:border-slate-800 flex items-center justify-center shrink-0"
                                  title="Delete Goal"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Quotes Banner decoration card */}
              <div className="p-6 bg-gradient-to-r from-purple-100/30 to-purple-50/10 dark:from-purple-950/15 dark:to-slate-900 border border-purple-100/50 dark:border-purple-950 rounded-[2rem] flex items-center gap-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3 opacity-20">
                  <Sparkles className="w-16 h-16 text-purple-400" />
                </div>
                <div className="w-10 h-10 rounded-2xl bg-white dark:bg-slate-900 flex items-center justify-center border border-purple-100 dark:border-slate-800 shadow-sm shrink-0">
                  <Smile className="w-5.5 h-5.5 text-purple-650" />
                </div>
                <div className="text-left">
                  <p className="text-[13.5px] font-heading font-extrabold text-slate-900 dark:text-white">Discipline today, freedom tomorrow.</p>
                  <p className="text-[10.5px] text-slate-450 mt-0.5">— GoalPod AI Coach</p>
                </div>
              </div>
            </div>

            {/* Right Column: Weekly Activity chart & members listings */}
            <div className="space-y-6">
              
              {/* Spline area activity log */}
              <div className="bg-[#FCF7F2] dark:bg-slate-900 border border-[#F7E6E4] dark:border-slate-800 p-5 rounded-[2.5rem] shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-purple-500" />
                    <span className="font-heading font-extrabold text-[15px] text-[#2D294C] dark:text-white">Weekly Activity</span>
                  </div>
                  <span className="text-[9px] text-[#2D294C]/80 font-bold uppercase tracking-wider font-sans bg-[#F7E6E4] px-2.5 py-1 rounded-full border border-[#F7E6E4]/40">
                    LAST 7 DAYS
                  </span>
                </div>

                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={getChartData()} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorActivity" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="name" stroke="#CEB5C3" fontSize={9.5} tickLine={false} axisLine={false} />
                      <YAxis stroke="#CEB5C3" fontSize={9.5} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: "#FCF7F2", 
                          borderColor: "#F7E6E4", 
                          borderRadius: "16px", 
                          fontSize: "11px", 
                          color: "#2D294C",
                          fontFamily: "Inter" 
                        }} 
                      />
                      <Area type="monotone" dataKey="count" stroke="#8B5CF6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorActivity)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Dynamic Chart Summary Footer */}
                {(() => {
                  const chartData = getChartData();
                  const maxDay = chartData.reduce((max, d) => d.count > max.count ? d : max, chartData[0] || { name: "N/A", count: 0 });
                  const totalCount = chartData.reduce((sum, d) => sum + d.count, 0);
                  const dayNames: Record<string, string> = {
                    "Mon": "Monday", "Tue": "Tuesday", "Wed": "Wednesday", "Thu": "Thursday",
                    "Fri": "Friday", "Sat": "Saturday", "Sun": "Sunday"
                  };
                  const fullDayName = dayNames[maxDay.name] || maxDay.name;
                  return (
                    <div className="flex items-center justify-between pt-3 border-t border-[#F7E6E4] dark:border-slate-800 text-[11.5px] font-sans">
                      <span className="text-[#6F6875] font-semibold">Most active day: <span className="font-extrabold text-[#2D294C] dark:text-white capitalize">{fullDayName}</span></span>
                      <span className="bg-[#F7E6E4] dark:bg-purple-950/40 text-[#2D294C] dark:text-purple-300 px-3 py-1 rounded-full font-bold text-[10px] border border-[#F7E6E4]/40">
                        {totalCount} check-in{totalCount !== 1 && "s"}
                      </span>
                    </div>
                  );
                })()}
              </div>

              {/* Members status card */}
              <div className="bg-[#FCF7F2] dark:bg-slate-900 border border-slate-250 dark:border-slate-800 p-5 rounded-[2rem] shadow-[0_1px_3px_rgba(45,41,76,0.02)] space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                  <span className="font-heading font-extrabold text-[14px] text-slate-900 dark:text-white">Pod Members Status</span>
                  <span className="text-[10px] text-slate-400 font-bold">{activePod.members.length} Members</span>
                </div>
                
                <div className="space-y-2.5">
                  {activePod.members.map((member) => (
                    <div 
                      key={member.userId || member.name}
                      className={`flex items-center justify-between p-3 rounded-2xl border transition-all ${
                        member.checkedInToday
                          ? "bg-emerald-50/10 dark:bg-emerald-950/10 border-emerald-100 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-400"
                          : "bg-slate-50/50 dark:bg-slate-950/20 border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 text-left">
                        <div className={`w-7.5 h-7.5 rounded-full flex items-center justify-center font-extrabold text-[11px] border ${
                          member.checkedInToday
                            ? "bg-emerald-100 border-emerald-250 text-emerald-700 dark:bg-emerald-950"
                            : "bg-slate-100 border-slate-200 text-slate-500 dark:bg-slate-850 dark:border-slate-800"
                        }`}>
                          {member.avatar || member.name[0].toUpperCase()}
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[12px] font-bold block leading-none">{member.name}</span>
                          <span className="text-[9px] font-mono block opacity-60 leading-none mt-0.5">{member.streak}d streak</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {!member.checkedInToday && member.name !== user?.name && (
                          <button
                            onClick={() => nudgeMember(activePod.id, member.name)}
                            className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-500 rounded-lg text-[9.5px] font-bold uppercase transition-all cursor-pointer border border-rose-100 flex items-center gap-1"
                            title={`Nudge ${member.name}`}
                          >
                            <BellRing className="w-3 h-3" /> Nudge
                          </button>
                        )}
                        {activePod.isOwner && member.userId !== user?.id && member.name !== user?.name && (
                          <button
                            onClick={() => {
                              if (confirm(`Are you sure you want to remove ${member.name} from the pod?`)) {
                                removeMember(activePod.id, member.userId);
                              }
                            }}
                            className="p-1.5 bg-slate-50 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-550 hover:text-rose-600 rounded-lg text-[10px] font-bold transition-all cursor-pointer border border-slate-200 dark:border-slate-700"
                            title={`Remove ${member.name}`}
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coffee mug card */}
              <div className="p-5 bg-gradient-to-tr from-rose-50/20 to-purple-50/10 dark:from-purple-950/10 dark:to-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2rem] flex flex-col items-center justify-center text-center space-y-2 relative overflow-hidden min-h-[140px]">
                <div className="text-[18px] font-heading font-extrabold text-[#2D294C] dark:text-white leading-none">FOCUS. PLAN. WIN.</div>
                <p className="text-[10.5px] text-slate-450 leading-relaxed max-w-[200px]">Keep consistency high and help your Pod win the sprint!</p>
                <div className="text-3xl animate-bounce pt-1">☕</div>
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
            <MessageSquare className="w-4.5 h-4.5 text-purple-600" />
            <span className="font-heading font-extrabold text-[13.5px] text-slate-900 dark:text-white">Pod Lounge Chat</span>
          </div>
          
          {/* Messages box */}
          <div className="flex-1 overflow-y-auto no-scrollbar p-5 space-y-4">
            {(!activePod.chat || activePod.chat.length === 0) ? (
              <div className="text-center text-slate-450 text-[12px] py-12">No messages. Start the conversation!</div>
            ) : (
              (activePod.chat || []).map((chat, idx) => {
                const isCurrentUser = chat.user === user?.name;
                const chatTime = chat.time ? new Date(chat.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Just now";
                return (
                  <div key={idx} className={`flex items-start gap-2.5 ${isCurrentUser ? "flex-row-reverse" : ""}`}>
                    <div className="w-7 h-7 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-605 dark:text-purple-400 flex items-center justify-center text-[10.5px] font-extrabold shrink-0 border border-purple-200 dark:border-purple-900/50">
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
                            : "bg-white dark:bg-slate-950/50 dark:text-slate-350 border border-slate-100 dark:border-slate-80 rounded-tl-none"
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
              placeholder={`Message ${activePod.name}...`}
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              className="flex-1 bg-white dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2 text-[12.5px] focus:outline-none focus:border-purple-500 dark:text-white"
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

      {/* Tab Render: AI Twin & Insights */}
      {activeTab === "ai-coach" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
          
          {/* Left Column: AI Accountability Twin Advice & Optimization */}
          <div className="space-y-6">
            {/* AI Accountability Twin Card */}
            <div className="bg-[#FCF7F2] dark:bg-slate-900 border border-slate-250 dark:border-slate-80 p-6 rounded-3xl shadow-[0_1px_2px_rgba(0,0,0,0.01)] space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Bot className="w-5 h-5 text-purple-600 shrink-0" />
                  <span className="font-heading font-extrabold text-[14px] text-slate-950 dark:text-white">AI Accountability Twin</span>
                </div>
                <span className="text-[9.5px] uppercase font-extrabold tracking-widest text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-mono">
                  Active
                </span>
              </div>

              <div className="p-4 bg-white dark:bg-slate-950/50 border border-slate-100 dark:border-slate-80 rounded-2xl text-[12.5px] leading-relaxed text-slate-500 dark:text-slate-350 space-y-2 text-left">
                <p className="font-semibold text-slate-800 dark:text-slate-200">
                  {twinInsight ? twinInsight.insight : `"Evaluating your habit patterns..."`}
                </p>
                <p className="text-slate-400 dark:text-slate-500 text-[11px]">
                  {twinInsight ? twinInsight.detail : "Analyzing check-in velocities..."}
                </p>
              </div>

              <button
                onClick={() => alert(`Habit Reminders: Reminders configured based on AI analysis.`)}
                className="w-full py-2.5 border border-purple-100 dark:border-purple-900 text-purple-655 dark:text-purple-400 hover:bg-purple-50/30 text-[12px] font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 bg-transparent"
              >
                <Sparkles className="w-4 h-4 text-purple-655" />
                Optimize Habits
              </button>
            </div>

            {/* AI Weekly Reflection Summary */}
            <div className="bg-[#FCF7F2] dark:bg-slate-900 border border-slate-250 dark:border-slate-850 p-6 rounded-3xl shadow-[0_1px_2px_rgba(0,0,0,0.01)] space-y-4">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-5 h-5 text-indigo-500 shrink-0" />
                <span className="font-heading font-extrabold text-[14px] text-slate-950 dark:text-white">Weekly Retrospective Reflection</span>
              </div>

              <div className="space-y-3 text-left">
                <div className="flex justify-between items-center text-[12.5px]">
                  <span className="text-slate-500">Consistency Score:</span>
                  <span className="font-bold text-emerald-600 font-mono">{weeklyReflection.consistencyScore}%</span>
                </div>
                <div className="text-[12.5px] leading-relaxed text-slate-500 dark:text-slate-400 font-medium">
                  {weeklyReflection.summary}
                </div>
              </div>

              <button
                onClick={() => alert(`Reflection Suggestions:\n- ${weeklyReflection.suggestions.join('\n- ')}`)}
                className="w-full py-2.5 bg-white dark:bg-slate-800 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-350 text-[12px] font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 border border-slate-200"
              >
                View Coach Suggestions
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Column: AI Weekly Challenge Generator */}
          <div>
            <div className="bg-[#FCF7F2] dark:bg-slate-900 border border-slate-255 dark:border-slate-80 p-6 rounded-3xl shadow-[0_1px_2px_rgba(0,0,0,0.01)] space-y-4 h-full flex flex-col justify-between">
              <div className="space-y-4 text-left">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Trophy className="w-5 h-5 text-amber-500 shrink-0" />
                    <span className="font-heading font-extrabold text-[14px] text-slate-950 dark:text-white">AI Weekly Challenge</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded font-mono">
                    +{weeklyChallenge.xpReward} XP
                  </span>
                </div>

                <div className="space-y-2">
                  <h5 className="text-[13.5px] font-bold text-slate-900 dark:text-white">{weeklyChallenge.title}</h5>
                  <p className="text-[12.5px] text-slate-500 dark:text-slate-400 leading-relaxed">{weeklyChallenge.description}</p>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex justify-between items-center text-[11px] font-bold text-slate-400 border-t border-slate-50 dark:border-slate-80 pt-3">
                  <span>Difficulty: {weeklyChallenge.difficulty}</span>
                  <span>Ends: {weeklyChallenge.deadline}</span>
                </div>

                <button
                  onClick={() => alert("Challenge Accepted! Good luck.")}
                  className="w-full py-2.5 bg-[#2D294C] hover:bg-[#231F3C] text-white rounded-xl text-[12px] font-bold transition-all cursor-pointer shadow-sm border-0"
                >
                  Accept Challenge
                </button>
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
