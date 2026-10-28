import { useState } from "react";
import { useGoalPod } from "../../context/GoalPodContext";
import { Bot, UserCheck, Calendar, ShieldAlert } from "lucide-react";


export default function AITools() {
  const {
    activeProject,
    runAITaskBreakdown,
    applyAITaskRecommendations,
    planSprintWithAI
  } = useGoalPod();

  const [promptText, setPromptText] = useState("");
  const [loadingBreakdown, setLoadingBreakdown] = useState(false);

  if (!activeProject) return null;

  const handleBreakdownSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptText.trim()) return;
    setLoadingBreakdown(true);
    try {
      await runAITaskBreakdown(activeProject.id, promptText);
      setPromptText("");
    } catch (err) {
      console.error("AI breakdown error:", err);
      alert("AI Task Breakdown failed. Please check backend configuration.");
    } finally {
      setLoadingBreakdown(false);
    }
  };

  // Mock stalled tasks
  const stalledTasks = [
    {
      title: "Unit Testing Integration",
      assignedTo: "Aman",
      inactiveHours: 76,
      risk: "Critical",
      suggestion: "Aman has high workload in other courses. Reassign to Priya or split into smaller chunks (e.g. Auth Route Testing).",
      color: "border-red-200 bg-red-50/20 text-red-700",
      dot: "bg-red-500"
    },
    {
      title: "MongoDB Index Strategy",
      assignedTo: "Priya",
      inactiveHours: 32,
      risk: "Watch",
      suggestion: "Priya is waiting on Rahul's Auth schema task. Resolve blocker in standup.",
      color: "border-amber-200 bg-amber-50/20 text-amber-700",
      dot: "bg-amber-400"
    }
  ];

  // Recommended Assignments list calculated dynamically from project data
  const getRecommendedAssignments = () => {
    if (!activeProject || !activeProject.tasks || !activeProject.members) return [];
    
    // Find unassigned tasks
    const unassignedTasks = activeProject.tasks.filter(t => t.assignedTo === "Unassigned");
    const members = activeProject.members;
    if (members.length === 0) return [];

    return unassignedTasks.map((t, idx) => {
      // Find matching member by role match or default to round-robin
      let member = members[idx % members.length];
      const matchName = members.find(name => {
        const lower = name.toLowerCase();
        if ((t.category === "Backend" || t.category === "Authentication") && lower.includes("rahul")) return true;
        if ((t.category === "Database" || t.category === "Documentation") && lower.includes("priya")) return true;
        if ((t.category === "Testing" || t.category === "Presentation") && lower.includes("aman")) return true;
        if ((t.category === "Frontend") && lower.includes("laxmi")) return true;
        return false;
      });

      if (matchName) {
        member = matchName;
      }

      const score = 0.8 + (idx * 0.03) % 0.15;
      let matchText = "Good match based on workload availability";
      if (t.category === "Frontend" || t.category === "Presentation") {
        matchText = "Strong frontend/UI styling match";
      } else if (t.category === "Backend" || t.category === "Authentication") {
        matchText = "Backend routing and logic match";
      } else if (t.category === "Database") {
        matchText = "Database querying & indexing specialization";
      } else if (t.category === "Testing") {
        matchText = "Balanced sprint load match";
      }

      return {
        task: t.title,
        member,
        score: score.toFixed(2),
        match: matchText
      };
    }).slice(0, 5); // Limit to top 5 recommendations
  };

  const recommendedAssignments = getRecommendedAssignments();

  // Dynamic Sprint planner stats
  const totalBacklogLoad = activeProject?.tasks
    ? activeProject.tasks.filter(t => t.status !== "Done").reduce((sum, t) => sum + (t.estimatedHours || 0), 0)
    : 0;

  const sprintCapacityLimit = activeProject?.members
    ? Math.max(48, activeProject.members.length * 12)
    : 48;

  const capacityRiskRate = sprintCapacityLimit > 0
    ? Math.round((totalBacklogLoad / sprintCapacityLimit) * 100)
    : 0;

  const getRiskStatus = (rate: number) => {
    if (rate <= 80) return { label: "Safe", color: "text-emerald-600" };
    if (rate <= 100) return { label: "Watch", color: "text-amber-500" };
    return { label: "Critical", color: "text-rose-500" };
  };

  const riskStatus = getRiskStatus(capacityRiskRate);

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      
      {/* Header */}
      <div className="border-b border-[#D9D2BF] pb-4">
        <h2 className="font-serif font-extrabold text-2xl sm:text-3xl text-[#12251C] tracking-tight">
          AI Project Manager
        </h2>
        <p className="text-xs sm:text-sm text-[#12251C]/70 mt-1">
          Automated task breakdowns, workload balancing, and sprint health analytics powered by Gemini.
        </p>
      </div>

      {/* 1. AI Task Breakdown Generator */}
      <div className="bg-white border border-[#D9D2BF] p-5 sm:p-6 rounded-2xl shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#1F4A38]/10 text-[#1F4A38] flex items-center justify-center">
            <Bot className="w-5 h-5 text-[#1F4A38]" />
          </div>
          <h3 className="font-sans font-bold text-base text-[#12251C]">
            Break down feature or project with AI
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-[#12251C]/70 leading-relaxed">
          Type your project idea or feature description below. GoalPod's Gemini engine will decompose it into modular categories (Frontend, Backend, Database, etc.) and auto-populate your Kanban board backlog.
        </p>

        <form onSubmit={handleBreakdownSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            required
            placeholder="e.g. Build Smart Attendance System with geofencing..."
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
            className="flex-1 bg-white border border-[#D9D2BF] rounded-xl px-4 py-2.5 text-sm text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]"
          />
          <button
            type="submit"
            disabled={loadingBreakdown}
            className="px-5 py-2.5 bg-[#F2C230] hover:bg-[#dfb128] disabled:opacity-50 text-[#12251C] rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-all shadow-xs flex items-center justify-center gap-1.5 shrink-0 border-0"
          >
            {loadingBreakdown ? "Analyzing..." : "Generate breakdown"}
          </button>
        </form>
      </div>

      {/* 2. AI Recommended Assignments & Sprint Planner Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Recommended Assignments */}
        <div className="bg-white border border-[#D9D2BF] p-5 sm:p-6 rounded-2xl shadow-xs space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#D9D2BF]/60 pb-3">
              <div className="flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-[#1F4A38]" />
                <span className="font-sans font-bold text-sm sm:text-base text-[#12251C]">Smart Task Allocator</span>
              </div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#1F4A38] bg-[#1F4A38]/10 px-2.5 py-0.5 rounded-full">
                Skill Match
              </span>
            </div>

            <div className="space-y-2.5 max-h-64 overflow-y-auto no-scrollbar">
              {recommendedAssignments.length === 0 ? (
                <div className="text-center py-8 text-[#12251C]/50 text-xs border border-dashed border-[#D9D2BF] rounded-xl bg-[#FBF9F3]">
                  No unassigned tasks or active members in the project backlog.
                </div>
              ) : (
                recommendedAssignments.map((rec) => (
                  <div key={rec.task} className="p-3 border border-[#D9D2BF] bg-[#FBF9F3] rounded-xl space-y-1">
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="font-bold text-[#12251C]">{rec.task}</span>
                      <span className="font-bold text-[#1F4A38] text-xs">Match: {Math.round(Number(rec.score) * 100)}%</span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-[#12251C]/70">
                      <span>Suggested: <strong className="text-[#12251C]">{rec.member}</strong></span>
                      <span className="text-[11px] text-[#5F8F6B] font-medium">{rec.match}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                applyAITaskRecommendations(activeProject.id);
                alert("AI Recommendations applied successfully!");
              }}
              className="w-full py-2.5 bg-[#1F4A38] hover:bg-[#16382A] text-[#F4F0E4] rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-all shadow-xs border-0"
            >
              Auto-assign members
            </button>
          </div>
        </div>

        {/* AI Sprint Planner */}
        <div className="bg-white border border-[#D9D2BF] p-5 sm:p-6 rounded-2xl shadow-xs space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-[#D9D2BF]/60 pb-3">
              <Calendar className="w-5 h-5 text-[#1F4A38]" />
              <span className="font-sans font-bold text-sm sm:text-base text-[#12251C]">AI Sprint Planner</span>
            </div>
            <p className="text-xs text-[#12251C]/70 leading-relaxed font-medium">
              Analyzes your sprint deadline, team velocity, and availability to balance backlog load.
            </p>

            <div className="bg-[#FBF9F3] p-4 border border-[#D9D2BF] rounded-xl space-y-2.5 text-xs text-[#12251C] font-medium">
              <div className="flex justify-between">
                <span className="text-[#12251C]/70">Total Backlog Load:</span>
                <span className="font-bold text-[#12251C]">{totalBacklogLoad} hrs</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#12251C]/70">Sprint Capacity Limit:</span>
                <span className="font-bold text-[#12251C]">{sprintCapacityLimit} hrs</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#12251C]/70">Capacity Risk Rate:</span>
                <span className="font-bold px-2 py-0.5 rounded text-[11px] bg-white border border-[#D9D2BF]">
                  <span className={capacityRiskRate <= 80 ? "text-[#2E7D32]" : capacityRiskRate <= 100 ? "text-[#B45309]" : "text-[#B91C1C]"}>
                    {capacityRiskRate}% ({riskStatus.label})
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                planSprintWithAI(activeProject.id);
                alert("AI Sprint plan established for current cycle!");
              }}
              className="w-full py-2.5 border border-[#1F4A38] hover:bg-[#1F4A38]/5 text-[#1F4A38] text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer bg-white"
            >
              Plan Next Sprint with AI
            </button>
          </div>
        </div>

      </div>

      {/* 3. Stalled Task Detection warnings */}
      <div className="space-y-3.5">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-[#DC2626]" />
          <h4 className="font-sans font-bold text-sm sm:text-base text-[#12251C]">Stalled Task Risk Detection</h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {stalledTasks.map((t, idx) => (
            <div key={idx} className="p-4 bg-white border border-[#D9D2BF] rounded-2xl space-y-3 shadow-xs">
              <div className="flex justify-between items-start">
                <div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    t.risk === "Critical" 
                      ? "bg-[#FEE2E2] text-[#B91C1C] border border-[#FCA5A5]" 
                      : "bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A]"
                  }`}>
                    {t.risk} Risk ({t.inactiveHours}h inactive)
                  </span>
                  <h5 className="font-sans font-bold text-sm mt-2 text-[#12251C]">{t.title}</h5>
                </div>
                <div className="w-6 h-6 bg-[#1F4A38] text-[#F4F0E4] rounded-full flex items-center justify-center font-bold text-[10px]">
                  {t.assignedTo[0]}
                </div>
              </div>
              
              <p className="text-xs text-[#12251C]/70 leading-relaxed">{t.suggestion}</p>

              <div className="flex gap-2 pt-2 border-t border-[#D9D2BF]/60">
                <button
                  onClick={() => alert(`Escalating stalled task: ${t.title} to daily standup.`)}
                  className="flex-1 py-1.5 bg-[#FBF9F3] hover:bg-[#EBE5D2] border border-[#D9D2BF] text-xs font-bold text-[#12251C] rounded-lg transition-all cursor-pointer text-center"
                >
                  Escalate to Standup
                </button>
                <button
                  onClick={() => alert(`Reassigning task: ${t.title}`)}
                  className="flex-1 py-1.5 bg-[#1F4A38] hover:bg-[#16382A] text-[#F4F0E4] text-xs font-bold rounded-lg transition-all cursor-pointer text-center border-0"
                >
                  Reassign
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
