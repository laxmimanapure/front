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
    <div className="space-y-8 animate-fade-in">
      
      {/* 1. AI Task Breakdown Generator */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 p-6 rounded-3xl space-y-4">
        <div className="flex items-center gap-2">
          <Bot className="w-5.5 h-5.5 text-cyan-600 animate-pulse" />
          <h3 className="font-heading font-extrabold text-[15px] text-slate-950 dark:text-white">
            ✨ Break Down Project with AI
          </h3>
        </div>
        <p className="text-[12.5px] text-slate-450 leading-relaxed font-medium">
          Type your project idea or feature description below. GoalPod's Gemini engine will decompose it into modular categories (Frontend, Backend, Database, etc.) and auto-populate your Kanban board backlog.
        </p>

        <form onSubmit={handleBreakdownSubmit} className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            required
            placeholder="e.g. Build Smart Attendance System with geofencing..."
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
            className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-2.5 text-[13px] focus:outline-none focus:border-cyan-500 dark:text-white"
          />
          <button
            type="submit"
            disabled={loadingBreakdown}
            className="px-5 bg-cyan-600 hover:bg-cyan-700 disabled:bg-slate-400 text-white rounded-xl text-[12.5px] font-bold cursor-pointer transition-colors shadow-sm flex items-center gap-1.5 shrink-0"
          >
            {loadingBreakdown ? "Analyzing..." : "Generate Tasks"}
          </button>
        </form>
      </div>

      {/* 2. AI Recommended Assignments & Sprint Planner Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Recommended Assignments */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 p-6 rounded-3xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <UserCheck className="w-5 h-5 text-cyan-600" />
              <span className="font-heading font-extrabold text-[14px] text-slate-950 dark:text-white">AI Recommended Assignments</span>
            </div>
            <span className="text-[9.5px] uppercase font-extrabold tracking-widest text-slate-400 font-mono">Advisory</span>
          </div>

          <div className="space-y-3 max-h-60 overflow-y-auto no-scrollbar">
            {recommendedAssignments.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-[12.5px] border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                No unassigned tasks or active members in the project backlog.
              </div>
            ) : (
              recommendedAssignments.map((rec) => (
                <div key={rec.task} className="p-3 border border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/20 rounded-xl space-y-1">
                  <div className="flex justify-between items-center text-[12.5px]">
                    <span className="font-bold text-slate-850 dark:text-slate-200">{rec.task}</span>
                    <span className="font-bold text-cyan-600 font-mono">Score: {rec.score}</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px] text-slate-400">
                    <span>Rec Assignee: <strong className="text-slate-650 dark:text-slate-350">{rec.member}</strong></span>
                    <span className="text-[10px] font-normal italic">{rec.match}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="flex gap-2 pt-2">
            <button
              onClick={() => {
                applyAITaskRecommendations(activeProject.id);
                alert("AI Recommendations applied successfully!");
              }}
              className="flex-1 py-2.5 bg-slate-950 dark:bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-[12px] font-bold cursor-pointer transition-all shadow-sm"
            >
              Accept Recommendations
            </button>
          </div>
        </div>

        {/* AI Sprint Planner */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 p-6 rounded-3xl space-y-4">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-5 h-5 text-cyan-600" />
            <span className="font-heading font-extrabold text-[14px] text-slate-950 dark:text-white">AI Sprint Planner</span>
          </div>
          <p className="text-[12px] text-slate-500 leading-relaxed font-medium">
            Analyzes your sprint deadline, overall velocity stability (95%), team availability, and sorts task dependencies topologically.
          </p>

          <div className="bg-slate-50 dark:bg-slate-950/50 p-4 border border-slate-100 dark:border-slate-850 rounded-2xl space-y-3 text-[12.5px] text-slate-650 dark:text-slate-450 font-medium">
            <div className="flex justify-between">
              <span>Total Backlog Load:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200 font-mono">{totalBacklogLoad} hrs</span>
            </div>
            <div className="flex justify-between">
              <span>Sprint Capacity Limit:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200 font-mono">{sprintCapacityLimit} hrs</span>
            </div>
            <div className="flex justify-between">
              <span>Capacity Risk Rate:</span>
              <span className={`${riskStatus.color} font-bold uppercase font-mono`}>{capacityRiskRate}% ({riskStatus.label})</span>
            </div>
          </div>

          <button
            onClick={() => {
              planSprintWithAI(activeProject.id);
              alert("AI Sprint plan established for current cycle!");
            }}
            className="w-full py-2.5 border border-cyan-200 dark:border-cyan-800 hover:bg-cyan-50/20 text-cyan-600 dark:text-cyan-400 text-[12px] font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1"
          >
            Plan Next Sprint with AI
          </button>
        </div>

      </div>

      {/* 3. Stalled Task Detection warnings */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-rose-500" />
          <h4 className="text-[14px] font-heading font-extrabold text-slate-900 dark:text-white">Stalled Task Risk Detection</h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {stalledTasks.map((t, idx) => (
            <div key={idx} className={`p-4 border rounded-2xl space-y-3.5 ${t.color}`}>
              <div className="flex justify-between items-start">
                <div>
                  <span className={`px-1.5 py-0.5 rounded text-[8.5px] uppercase font-extrabold border ${
                    t.risk === "Critical" ? "bg-red-100 border-red-200" : "bg-amber-100 border-amber-200"
                  }`}>
                    {t.risk} Risk ({t.inactiveHours}h inactive)
                  </span>
                  <h5 className="text-[13.5px] font-heading font-extrabold mt-2 leading-none text-slate-900 dark:text-slate-200">{t.title}</h5>
                </div>
                <div className="w-5 h-5 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center font-bold text-[9px] border text-slate-600">
                  {t.assignedTo[0]}
                </div>
              </div>
              
              <p className="text-[12px] leading-relaxed text-slate-500 dark:text-slate-450 mt-1.5">{t.suggestion}</p>

              <div className="flex gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/30">
                <button
                  onClick={() => alert(`Escalating stalled task: ${t.title} to daily standup.`)}
                  className="flex-1 py-1.5 bg-white hover:bg-slate-100 dark:bg-slate-900 border border-slate-250 dark:border-slate-800 text-[10.5px] font-bold text-slate-650 dark:text-slate-350 rounded-lg transition-all cursor-pointer text-center"
                >
                  Escalate to Standup
                </button>
                <button
                  onClick={() => alert(`Reassigning task: ${t.title}`)}
                  className="flex-1 py-1.5 bg-slate-900 dark:bg-cyan-600 text-white hover:bg-cyan-700 text-[10.5px] font-bold rounded-lg transition-all cursor-pointer text-center"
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
