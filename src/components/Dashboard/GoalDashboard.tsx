import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGoalPod } from "../../context/GoalPodContext";
import { 
  Target, Flame, Bot, Trophy, Calendar, Sparkles, CheckSquare, 
  MessageSquare, Plus, BellRing, ShieldAlert, ArrowRight, X, Heart, 
  MoreHorizontal, Trash2, Check
} from "lucide-react";
import { aiService } from "../../services/ai";
import { podsService } from "../../services/pods";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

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
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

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

  // Fetch check-ins list dynamically for actual weekly activity charts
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
    const dayLetters = ["S", "M", "T", "W", "T", "F", "S"];
    const chartData = [];
    
    // Group counts for the last 7 days dynamically
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString("sv", { timeZone: "Asia/Kolkata" });
      const letter = dayLetters[d.getDay()];
      const dayFullName = d.toLocaleDateString("en-US", { weekday: "short" });
      
      const count = checkIns.filter(c => c.dateString === dateStr).length;
      chartData.push({
        name: letter,
        fullName: dayFullName,
        count: count,
        displayCount: Math.max(count, 0.4) // minimum stub height so zero values are always visible
      });
    }
    return chartData;
  };

  if (!activePod) {
    return (
      <div className="border border-dashed border-[#D9D2BF] p-12 text-center rounded-2xl space-y-4 bg-white max-w-4xl mx-auto shadow-xs">
        <Target className="w-10 h-10 text-[#1F4A38] mx-auto animate-pulse" />
        <h4 className="text-[17px] font-sans font-bold text-[#1F4A38]">No active Pod selected.</h4>
        <p className="text-[#12251C]/70 text-[13px] mb-4 font-sans">Create your first accountability pod or join an existing one using an invite code.</p>
        <div className="flex justify-center gap-3">
          <button onClick={onOpenCreatePod} className="px-5 py-2.5 bg-[#1F4A38] hover:bg-[#2E6A52] text-[#F4F0E4] rounded-full text-[12.5px] font-bold cursor-pointer border-0 transition-all shadow-xs">+ Create Pod</button>
          <button onClick={onOpenJoinPod} className="px-5 py-2.5 border border-[#1F4A38] text-[#1F4A38] hover:bg-[#1F4A38] hover:text-[#F4F0E4] rounded-full text-[12.5px] font-bold cursor-pointer bg-transparent transition-all">Join Pod</button>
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

  const greetingName = user?.name ? user.name.split(" ")[0] : "laxmi";

  return (
    <div className="space-y-3.5 sm:space-y-4 animate-fade-in w-full max-w-7xl mx-auto relative min-w-0">
      
      {/* Floating cheer hearts container */}
      <AnimatePresence>
        {cheers.map((cheer) => (
          <motion.div
            key={cheer.id}
            initial={{ opacity: 1, scale: 0.5, x: cheer.x - 12, y: cheer.y - 12 }}
            animate={{ opacity: 0, scale: 1.5, y: cheer.y - 80, rotate: 15 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="fixed z-50 pointer-events-none text-2xl"
          >
            💛
          </motion.div>
        ))}
      </AnimatePresence>

      {/* 1. Page Header (Pod name is main H1, muted greeting above, no emoji) */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 pt-1">
        <div className="text-left space-y-1">
          {/* Small muted greeting line ABOVE */}
          <p className="text-xs sm:text-[13px] text-[#12251C]/70 font-sans font-medium">
            Good to see you, {greetingName.toLowerCase()}
          </p>

          {/* Main H1: Pod Name in serif + Category Tag */}
          <div className="flex items-center gap-2.5">
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#12251C] leading-none tracking-tight">
              {activePod.name}
            </h1>
            <span className="bg-[#EBE5D2] text-[#12251C] text-[11px] font-sans font-bold px-2.5 py-0.5 rounded-full border border-[#D9D2BF]">
              {activePod.category}
            </span>
          </div>

          {/* Description, invite code and copy */}
          <div className="flex items-center gap-2 pt-0.5 text-xs text-[#12251C]/75 font-sans flex-wrap">
            {activePod.description && <span>{activePod.description}</span>}
            {activePod.description && <span>·</span>}
            <span>Invite code</span>
            <span className="bg-white px-2.5 py-0.5 rounded-md border border-[#D9D2BF] font-bold text-[#12251C] select-all">
              {activePod.inviteCode}
            </span>
            <button
              onClick={() => {
                navigator.clipboard.writeText(activePod.inviteCode);
                alert("Invite code copied to clipboard!");
              }}
              className="text-xs font-bold text-[#1F4A38] hover:underline cursor-pointer bg-transparent border-0"
            >
              Copy
            </button>
          </div>
        </div>

        {/* Compact Pod Switcher & Action Menu */}
        <div className="flex items-center gap-2 shrink-0 self-start md:self-auto pt-1">
          <select
            value={activePodId || ""}
            onChange={(e) => setActivePodId(e.target.value)}
            className="bg-white border border-[#D9D2BF] rounded-full px-3.5 py-1.5 text-xs font-bold text-[#12251C] focus:outline-none focus:border-[#1F4A38] shadow-xs cursor-pointer font-sans"
          >
            {pods.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          <button
            onClick={onOpenCreatePod}
            className="px-4 py-1.5 bg-[#1F4A38] hover:bg-[#2E6A52] text-[#F4F0E4] rounded-full text-xs font-bold shadow-xs transition-all flex items-center gap-1.5 cursor-pointer border-0 font-sans"
          >
            <Plus className="w-3.5 h-3.5 text-[#F4F0E4]" />
            <span>Create pod</span>
          </button>

          {/* "..." Pod Actions Menu */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="w-8.5 h-8.5 rounded-full bg-white hover:bg-[#EBE5D2] border border-[#D9D2BF] flex items-center justify-center text-[#12251C] cursor-pointer shadow-xs transition-all"
              title="More actions"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
            {isMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-[#D9D2BF] rounded-2xl shadow-lg py-1.5 z-30 font-sans">
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenJoinPod();
                  }}
                  className="w-full px-4 py-2 text-left text-xs font-bold text-[#12251C] hover:bg-[#EBE5D2]/50 flex items-center gap-2 cursor-pointer border-0 bg-transparent"
                >
                  <Plus className="w-3.5 h-3.5 text-[#1F4A38]" /> Join pod
                </button>
                {activePod.isOwner && (
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      if (
                        confirm(
                          `Are you sure you want to delete the pod "${activePod.name}"? This action is permanent and will delete all associated goals and check-ins.`
                        )
                      ) {
                        deletePod(activePod.id);
                      }
                    }}
                    className="w-full px-4 py-2 text-left text-xs font-bold text-[#BC4B4B] hover:bg-[#BC4B4B]/10 flex items-center gap-2 cursor-pointer border-0 bg-transparent border-t border-[#D9D2BF]/40"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-[#BC4B4B]" /> Delete pod
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. Streak at Risk Banner (Slim strip max 48px, pale butter background, solid green button/chip) */}
      {activePod.members.some((m) => !m.checkedInToday) && (
        <div className="bg-[#FEF9E6] border border-[#F2C230]/50 px-4 py-2 rounded-xl flex items-center justify-between gap-3 text-xs text-[#1F4A38] min-h-[44px] max-h-[48px] shadow-xs font-sans">
          <div className="flex items-center gap-2 truncate">
            <ShieldAlert className="w-4 h-4 text-[#B26A00] shrink-0" />
            <span className="truncate">
              Streak at risk: a pod member hasn't checked in today. Rescue tokens {activePod.rescueTokens}/3
            </span>
          </div>

          {activePod.rescueSessionActive ? (
            <div className="px-3 py-1 bg-[#5F8F6B]/20 text-[#1F4A38] border border-[#5F8F6B]/40 rounded-full text-xs font-bold flex items-center gap-1.5 shrink-0">
              <Check className="w-3.5 h-3.5 text-[#1F4A38]" />
              <span>Rescue active</span>
            </div>
          ) : (
            <button
              onClick={() => startStreakRescue(activePod.id)}
              disabled={activePod.rescueTokens <= 0}
              className="px-4 py-1.5 bg-[#1F4A38] hover:bg-[#2E6A52] text-[#F4F0E4] rounded-full text-xs font-bold shadow-xs transition-all disabled:opacity-50 cursor-pointer border-0 shrink-0"
            >
              Deploy rescue
            </button>
          )}
        </div>
      )}

      {/* 3. Hero Card: Deep green card with reduced height, bold sans streak, vertical dividers */}
      <div className="bg-[#1B4332] text-white rounded-2xl p-5 sm:p-6 shadow-md border border-[#2E6A52]/40 relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center md:divide-x md:divide-white/15">
          
          {/* Section 1: SHARED TEAM STREAK (5 cols, bold sans streak >= 56px, member chips) */}
          <div className="md:col-span-5 space-y-2.5 text-left md:pr-6">
            <span className="text-[#F2C230] text-[11px] font-bold tracking-wider uppercase font-sans block">
              SHARED TEAM STREAK
            </span>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#F2C230] flex items-center justify-center text-[#12251C] shadow-xs shrink-0">
                <Flame className="w-6 h-6 fill-current text-[#12251C]" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl sm:text-6xl font-sans font-black text-white leading-none tracking-tight tabular-nums">
                  {activePod.sharedStreak}
                </span>
                <div className="flex flex-col justify-center text-left leading-tight text-white/80 text-xs font-sans font-bold">
                  <span>days</span>
                  <span>streak</span>
                </div>
              </div>
            </div>

            {/* Member chips with yellow streak number */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1 font-sans">
              {activePod.members.map((member) => (
                <div key={member.userId || member.name} className="flex items-center gap-1 bg-white/10 px-2.5 py-0.5 rounded-full text-xs text-white">
                  <span>{member.name}</span>
                  <span className="font-bold text-[#F2C230]">{member.streak}d</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Progress ring (4 cols, stacked stats) */}
          <div className="md:col-span-4 md:px-6">
            {(() => {
              const overallProgress = activePod.goals.length > 0 
                ? Math.round(activePod.goals.reduce((acc, g) => acc + g.completionRate, 0) / activePod.goals.length)
                : 0;
              const habitsDoneCount = activePod.goals.filter(g => g.completedToday).length;
              const habitsTotalCount = activePod.goals.length;
              const focusHours = (habitsDoneCount * 0.5 + 1.0).toFixed(1);

              return (
                <div className="flex items-center justify-around gap-4 font-sans">
                  <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                    <svg className="w-20 h-20 transform -rotate-90">
                      <circle cx="40" cy="40" r="32" className="stroke-white/15" strokeWidth="6" fill="transparent" />
                      <circle cx="40" cy="40" r="32" className="stroke-[#F2C230]" strokeWidth="6" fill="transparent"
                        strokeDasharray={2 * Math.PI * 32}
                        strokeDashoffset={2 * Math.PI * 32 * (1 - overallProgress / 100)}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute text-center">
                      <span className="text-lg font-sans font-bold text-white block leading-none">{overallProgress}%</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-left text-xs text-white/90">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-white/70">Habits</span>
                      <span className="font-bold text-white tabular-nums">{habitsDoneCount}/{habitsTotalCount}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-white/70">Focus</span>
                      <span className="font-bold text-white tabular-nums">{focusHours}h</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-white/70">Energy</span>
                      <span className="font-bold text-[#F2C230]">High</span>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Section 3: AI COACH (3 cols, butter yellow CTA button) */}
          <div className="md:col-span-3 text-left space-y-1.5 md:pl-6 font-sans">
            <span className="text-[#F2C230] text-[11px] font-bold tracking-wider uppercase block">
              AI COACH
            </span>
            <p className="text-xs text-white/85 leading-snug">
              Nudges and strategy for your team.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setActiveTab("ai-coach")}
                className="w-full py-2.5 px-4 bg-[#F2C230] hover:bg-[#e5b520] text-[#12251C] font-bold rounded-full text-xs shadow-sm transition-all hover:scale-[1.01] cursor-pointer border-0"
              >
                Ask AI coach
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* 4. Tab Navigation (Clean sans headings) */}
      <div className="flex border-b border-[#D9D2BF] text-xs font-bold text-[#12251C]/70 relative z-0 overflow-x-auto no-scrollbar flex-nowrap whitespace-nowrap w-full">
        {(["overview", "chat", "ai-coach"] as const).map((tab) => {
          const tabLabel = tab === "ai-coach" ? "AI coach and insights" : tab === "chat" ? "Lounge chat" : "Habits overview";
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2.5 transition-all relative cursor-pointer font-sans border-0 bg-transparent flex items-center gap-1.5 shrink-0 ${
                isActive ? "text-[#1F4A38] font-bold text-[13px]" : "hover:text-[#1F4A38]"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeGoalTabLine"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1F4A38]"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
              {tabLabel}
            </button>
          );
        })}
      </div>

      {/* Tab Content: Habits Overview (Compact 2-Column Layout, First Card visible on 1080p) */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-0.5">
          
          {/* LEFT COLUMN: Active habits and goals (about 2/3: 8 cols) */}
          <div className="lg:col-span-8 space-y-3.5">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-sans font-bold text-[#12251C]">Active habits and goals</h3>
              <button
                onClick={onOpenCreateGoal}
                className="px-3.5 py-1.5 bg-[#1F4A38] hover:bg-[#2E6A52] text-[#F4F0E4] rounded-full text-xs font-bold flex items-center gap-1 cursor-pointer border-0 shadow-xs transition-all font-sans"
              >
                <Plus className="w-3.5 h-3.5 text-[#F4F0E4]" />
                <span>Add goal</span>
              </button>
            </div>

            <div className="space-y-3">
              {activePod.goals.length === 0 ? (
                <div className="text-center py-10 border border-dashed border-[#D9D2BF] rounded-xl text-[#12251C]/60 text-xs bg-white shadow-xs font-sans">
                  No goals defined yet. Click "Add goal" to create your first habit.
                </div>
              ) : (
                activePod.goals.map((goal) => {
                  const todayStr = new Date().toLocaleDateString("sv", { timeZone: "Asia/Kolkata" });
                  const checkedInMembers = activePod.members.filter((m) => {
                    return checkIns.some(
                      (c) => c.goalId === goal.id && c.userId === m.userId && c.dateString === todayStr
                    );
                  });

                  return (
                    <div
                      key={goal.id}
                      className="bg-white border border-[#D9D2BF] p-3.5 sm:p-4 rounded-xl flex flex-col justify-between gap-2.5 transition-all shadow-xs hover:border-[#1F4A38]/50"
                    >
                      {/* Top Row: Check Circle + Title & Badges + Streak */}
                      <div className="flex items-start justify-between gap-3 text-left">
                        <div className="flex items-start gap-3 min-w-0 flex-1">
                          {/* Large Check Circle */}
                          <button
                            onClick={() => onOpenCheckIn(goal.id)}
                            disabled={goal.completedToday}
                            className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-all cursor-pointer border-2 ${
                              goal.completedToday
                                ? "bg-[#1F4A38] text-white border-[#1F4A38] cursor-default shadow-xs"
                                : "border-stone-300 hover:border-[#1F4A38] bg-transparent text-transparent hover:text-[#1F4A38]/40"
                            }`}
                            title={goal.completedToday ? "Completed today" : "Click to check in"}
                          >
                            <CheckSquare className="w-4 h-4" />
                          </button>

                          <div className="min-w-0 flex-1">
                            <h4 className="font-sans text-sm sm:text-base font-bold text-[#12251C] leading-snug break-words">
                              {goal.title}
                            </h4>
                            <div className="flex items-center gap-2 mt-1 flex-wrap font-sans">
                              <span className="bg-[#EBE5D2] text-[#12251C] px-2.5 py-0.5 rounded-full text-[11px] font-medium">
                                {goal.frequency}
                              </span>
                              <span className="bg-[#FEF9E6] text-[#12251C] px-2.5 py-0.5 rounded-full text-[11px] font-bold border border-[#F2C230]/40">
                                {goal.streak}d streak
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="text-right shrink-0 font-sans flex items-center gap-3">
                          <span className="text-xs font-bold text-[#12251C]/70 block leading-none">
                            {goal.completionRate}% done
                          </span>
                          <button
                            onClick={() => onOpenCheckIn(goal.id)}
                            disabled={goal.completedToday}
                            className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer border-0 shadow-xs font-sans ${
                              goal.completedToday
                                ? "bg-[#EBE5D2] text-[#1F4A38] border border-[#D9D2BF] pointer-events-none"
                                : "bg-[#1F4A38] hover:bg-[#2E6A52] text-[#F4F0E4] hover:scale-[1.01]"
                            }`}
                          >
                            {goal.completedToday ? "Checked in ✓" : "Check-in"}
                          </button>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full bg-[#EBE5D2] h-1.5 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-[#1F4A38]"
                          initial={{ width: 0 }}
                          animate={{ width: `${goal.completionRate}%` }}
                          transition={{ duration: 0.6, ease: "easeOut" }}
                        />
                      </div>

                      {/* Bottom Row: Quote / Avatars / Cheer / Delete */}
                      <div className="flex items-center justify-between gap-3 pt-0.5 text-xs font-sans">
                        <div className="flex items-center gap-2">
                          {/* Checked in members stack */}
                          <div className="flex items-center gap-1">
                            {checkedInMembers.map((m) => (
                              <div
                                key={m.userId || m.name}
                                className="w-5 h-5 rounded-full bg-[#5F8F6B]/20 text-[#1F4A38] border border-[#5F8F6B]/40 flex items-center justify-center text-[8px] font-bold -ml-1.5 first:ml-0"
                                title={`${m.name} checked in`}
                              >
                                {m.name[0].toUpperCase()}
                              </div>
                            ))}
                            {checkedInMembers.length === 0 && (
                              <span className="text-[11px] text-[#12251C]/50 font-medium">0 checked in today</span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={(e) => {
                              triggerCheer(e);
                              nudgeMember(activePod.id, "all");
                            }}
                            className="p-1.5 bg-[#F4F0E4] hover:bg-[#EBE5D2] border border-[#D9D2BF] text-[#F2C230] hover:text-[#D97706] rounded-full flex items-center justify-center cursor-pointer shadow-xs transition-all"
                            title="Cheer your team!"
                          >
                            <Heart className="w-3 h-3 fill-current" />
                          </button>

                          {activePod.isOwner && (
                            <button
                              onClick={() => {
                                if (confirm(`Are you sure you want to delete the goal "${goal.title}"?`)) {
                                  removeGoal(activePod.id, goal.id);
                                }
                              }}
                              className="p-1.5 text-[#12251C]/40 hover:text-[#BC4B4B] rounded-full transition-all cursor-pointer border border-[#D9D2BF] hover:border-[#BC4B4B]/40 flex items-center justify-center shrink-0 bg-transparent"
                              title="Delete goal"
                            >
                              <X className="w-3 h-3" />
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

          {/* RIGHT COLUMN: Weekly activity chart & summary (about 1/3: 4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* Weekly Activity Bar Chart */}
            <div className="bg-white border border-[#D9D2BF] p-4 sm:p-4.5 rounded-xl shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-sans font-bold text-[#12251C]">Weekly activity</h3>
                <span className="text-[11px] text-[#12251C] font-bold bg-[#EBE5D2] px-2.5 py-0.5 rounded-full font-sans">
                  7 days
                </span>
              </div>

              <div className="h-40 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={getChartData()} margin={{ top: 8, right: 8, left: -25, bottom: 0 }}>
                    <XAxis dataKey="name" stroke="#7A8F82" fontSize={11} tickLine={false} axisLine={false} />
                    <YAxis stroke="#7A8F82" fontSize={10} tickLine={false} axisLine={false} allowDecimals={false} />
                    <Tooltip 
                      cursor={{ fill: "rgba(31,74,56,0.06)" }}
                      formatter={(_value: any, _name: any, item: any) => [`${item.payload.count} check-ins (${item.payload.fullName})`, "Activity"]}
                      contentStyle={{ 
                        backgroundColor: "#FFFFFF", 
                        borderColor: "#D9D2BF", 
                        borderRadius: "12px", 
                        fontSize: "11px", 
                        color: "#12251C",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
                      }} 
                    />
                    <Bar dataKey="displayCount" radius={[4, 4, 0, 0]}>
                      {getChartData().map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={entry.count > 0 ? (index === 6 ? "#F2C230" : "#1F4A38") : "#EBE5D2"} 
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Chart Summary Footer */}
              {(() => {
                const chartData = getChartData();
                const maxDay = chartData.reduce((max, d) => d.count > max.count ? d : max, chartData[0] || { fullName: "N/A", count: 0 });
                const totalCount = chartData.reduce((sum, d) => sum + d.count, 0);
                return (
                  <div className="flex items-center justify-between pt-2.5 border-t border-[#D9D2BF] text-xs font-sans">
                    <span className="text-[#12251C]/75 font-medium">Most active: <strong className="font-bold text-[#1F4A38]">{maxDay.fullName}</strong></span>
                    <span className="bg-[#EBE5D2] text-[#1F4A38] px-2 py-0.5 rounded-full font-bold text-[10.5px]">
                      {totalCount} check-in{totalCount !== 1 ? "s" : ""}
                    </span>
                  </div>
                );
              })()}
            </div>

            {/* AI Coach & Insights Summary Card */}
            <div className="bg-white border border-[#D9D2BF] p-4 sm:p-4.5 rounded-xl shadow-xs space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-sans font-bold text-[#12251C]">AI coach and insights</h3>
                <span className="text-[10px] font-bold text-[#1F4A38] bg-[#EBE5D2] px-2 py-0.5 rounded-full font-sans">
                  Active
                </span>
              </div>
              <p className="text-xs text-[#12251C]/80 leading-relaxed text-left font-sans">
                {twinInsight ? twinInsight.insight : "Get instant accountability evaluations and recommendations."}
              </p>
              <button
                onClick={() => setActiveTab("ai-coach")}
                className="w-full py-2 bg-[#F4F0E4] hover:bg-[#EBE5D2] border border-[#D9D2BF] text-[#1F4A38] rounded-full text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 font-sans"
              >
                <span>Open coach and insights</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Pod Members Status Card */}
            <div className="bg-white border border-[#D9D2BF] p-4 sm:p-4.5 rounded-xl shadow-xs space-y-3">
              <div className="flex items-center justify-between border-b border-[#D9D2BF] pb-2">
                <h3 className="text-base font-sans font-bold text-[#12251C]">Pod members</h3>
                <span className="text-xs text-[#1F4A38] font-bold font-sans">{activePod.members.length} members</span>
              </div>
              
              <div className="space-y-2 font-sans">
                {activePod.members.map((member) => (
                  <div 
                    key={member.userId || member.name}
                    className="flex items-center justify-between p-2 rounded-lg border border-[#D9D2BF]/60 bg-[#F4F0E4]/30"
                  >
                    <div className="flex items-center gap-2 text-left">
                      <div className={`w-6.5 h-6.5 rounded-full flex items-center justify-center font-bold text-[10px] border ${
                        member.checkedInToday
                          ? "bg-[#5F8F6B]/20 border-[#5F8F6B] text-[#1F4A38]"
                          : "bg-white border-[#D9D2BF] text-[#12251C]/60"
                      }`}>
                        {member.avatar || member.name[0].toUpperCase()}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-[#12251C] block leading-none">{member.name}</span>
                        <span className="text-[10px] font-bold text-[#1F4A38] block mt-0.5 leading-none">{member.streak}d streak</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {!member.checkedInToday && member.name !== user?.name && (
                        <button
                          onClick={() => nudgeMember(activePod.id, member.name)}
                          className="px-2 py-0.5 bg-[#F2C230] hover:bg-[#dfb027] text-[#12251C] rounded-full text-[9.5px] font-bold uppercase transition-all cursor-pointer border-0 flex items-center gap-1 shadow-xs"
                          title={`Nudge ${member.name}`}
                        >
                          <BellRing className="w-2.5 h-2.5" /> Nudge
                        </button>
                      )}
                      {activePod.isOwner && member.userId !== user?.id && member.name !== user?.name && (
                        <button
                          onClick={() => {
                            if (confirm(`Are you sure you want to remove ${member.name} from the pod?`)) {
                              removeMember(activePod.id, member.userId);
                            }
                          }}
                          className="p-1 text-[#12251C]/40 hover:text-[#BC4B4B] rounded-full cursor-pointer border-0 bg-transparent"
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

          </div>
        </div>
      )}

      {/* Tab Content: Lounge Chat */}
      {activeTab === "chat" && (
        <div className="bg-white border border-[#D9D2BF] rounded-xl flex flex-col h-[500px] shadow-xs">
          {/* Header */}
          <div className="p-3.5 border-b border-[#D9D2BF] flex items-center gap-2 text-left">
            <MessageSquare className="w-4 h-4 text-[#1F4A38]" />
            <h3 className="text-base font-sans font-bold text-[#12251C]">Pod lounge chat</h3>
          </div>
          
          {/* Messages box */}
          <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3 font-sans">
            {(!activePod.chat || activePod.chat.length === 0) ? (
              <div className="text-center text-[#12251C]/60 text-xs py-16">No messages yet. Start the conversation with your pod!</div>
            ) : (
              (activePod.chat || []).map((chat, idx) => {
                const isCurrentUser = chat.user === user?.name;
                const chatTime = chat.time ? new Date(chat.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "Just now";
                return (
                  <div key={idx} className={`flex items-start gap-2 ${isCurrentUser ? "flex-row-reverse" : ""}`}>
                    <div className="w-6.5 h-6.5 rounded-full bg-[#EBE5D2] text-[#1F4A38] flex items-center justify-center text-[10px] font-bold shrink-0 border border-[#D9D2BF]">
                      {chat.user[0]}
                    </div>
                    <div className={`space-y-0.5 max-w-[70%] ${isCurrentUser ? "text-right" : ""}`}>
                      <div className="flex items-center gap-1.5 justify-start text-[11px] font-bold text-[#12251C]/70">
                        <span>{chat.user}</span>
                        <span>·</span>
                        <span className="text-[9.5px] font-normal">{chatTime}</span>
                      </div>
                      <div 
                        className={`p-2.5 rounded-xl text-xs leading-relaxed text-left inline-block ${
                          isCurrentUser
                            ? "bg-[#1F4A38] text-[#F4F0E4] rounded-tr-none shadow-xs"
                            : "bg-[#F4F0E4] border border-[#D9D2BF] text-[#12251C] rounded-tl-none shadow-xs"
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
          <form onSubmit={handleSendChat} className="p-3 border-t border-[#D9D2BF] flex gap-2 font-sans">
            <input
              type="text"
              placeholder={`Message ${activePod.name}...`}
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              className="flex-1 bg-white border border-[#D9D2BF] rounded-full px-4 py-2 text-xs text-[#12251C] placeholder-[#12251C]/45 focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]"
            />
            <button
              type="submit"
              className="px-5 bg-[#1F4A38] hover:bg-[#2E6A52] text-[#F4F0E4] rounded-full text-xs font-bold cursor-pointer transition-all border-0 shadow-xs"
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* Tab Content: AI Twin & Insights */}
      {activeTab === "ai-coach" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 font-sans">
          
          {/* Left Column: AI Accountability Twin Advice & Retrospective */}
          <div className="space-y-5">
            {/* AI Accountability Twin Card */}
            <div className="bg-white border border-[#D9D2BF] p-5 rounded-xl shadow-xs space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bot className="w-4.5 h-4.5 text-[#1F4A38] shrink-0" />
                  <h3 className="text-base font-sans font-bold text-[#12251C]">AI accountability twin</h3>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#1F4A38] bg-[#EBE5D2] border border-[#D9D2BF] px-2.5 py-0.5 rounded-full">
                  Active
                </span>
              </div>

              <div className="p-3.5 bg-[#F4F0E4]/60 border border-[#D9D2BF] rounded-xl text-xs leading-relaxed space-y-1.5 text-left">
                <p className="font-bold text-[#1F4A38]">
                  {twinInsight ? twinInsight.insight : `"Evaluating your habit patterns..."`}
                </p>
                <p className="text-[#12251C]/75 text-[11px]">
                  {twinInsight ? twinInsight.detail : "Analyzing check-in velocities..."}
                </p>
              </div>

              <button
                onClick={() => alert(`Habit Reminders: Reminders configured based on AI analysis.`)}
                className="w-full py-2 border border-[#1F4A38] text-[#1F4A38] hover:bg-[#1F4A38] hover:text-[#F4F0E4] text-xs font-bold rounded-full transition-all cursor-pointer flex items-center justify-center gap-1.5 bg-transparent"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#F2C230]" />
                Optimize habits
              </button>
            </div>

            {/* AI Weekly Reflection Summary */}
            <div className="bg-white border border-[#D9D2BF] p-5 rounded-xl shadow-xs space-y-3.5">
              <div className="flex items-center gap-2">
                <Calendar className="w-4.5 h-4.5 text-[#1F4A38] shrink-0" />
                <h3 className="text-base font-sans font-bold text-[#12251C]">Weekly retrospective reflection</h3>
              </div>

              <div className="space-y-2.5 text-left">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#12251C]/75 font-medium">Consistency score:</span>
                  <span className="font-bold text-[#1F4A38] text-sm">{weeklyReflection.consistencyScore}%</span>
                </div>
                <div className="text-xs leading-relaxed text-[#12251C]/80 font-medium">
                  {weeklyReflection.summary}
                </div>
              </div>

              <button
                onClick={() => alert(`Reflection Suggestions:\n- ${weeklyReflection.suggestions.join('\n- ')}`)}
                className="w-full py-2 border border-[#1F4A38] text-[#1F4A38] hover:bg-[#1F4A38] hover:text-[#F4F0E4] text-xs font-bold rounded-full transition-all cursor-pointer flex items-center justify-center gap-1.5 bg-transparent"
              >
                <span>View coach suggestions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Column: AI Weekly Challenge Generator */}
          <div>
            <div className="bg-white border border-[#D9D2BF] p-5 rounded-xl shadow-xs space-y-3.5 h-full flex flex-col justify-between">
              <div className="space-y-3 text-left">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-4.5 h-4.5 text-[#F2C230] shrink-0" />
                    <h3 className="text-base font-sans font-bold text-[#12251C]">AI weekly challenge</h3>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-[#12251C] bg-[#F2C230] px-2.5 py-0.5 rounded-full shadow-xs">
                    +{weeklyChallenge.xpReward} XP
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-sm font-bold text-[#1F4A38] font-sans">{weeklyChallenge.title}</h4>
                  <p className="text-xs text-[#12251C]/80 leading-relaxed font-medium">{weeklyChallenge.description}</p>
                </div>
              </div>

              <div className="space-y-3 pt-3">
                <div className="flex justify-between items-center text-[10.5px] font-bold text-[#12251C]/65 border-t border-[#D9D2BF] pt-2.5">
                  <span>Difficulty: {weeklyChallenge.difficulty}</span>
                  <span>Ends: {weeklyChallenge.deadline}</span>
                </div>

                <button
                  onClick={() => alert("Challenge Accepted! Good luck.")}
                  className="w-full py-2.5 bg-[#1F4A38] hover:bg-[#2E6A52] text-[#F4F0E4] rounded-full text-xs font-bold transition-all hover:scale-[1.01] cursor-pointer border-0 shadow-xs"
                >
                  Accept challenge
                </button>
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
