import { useState, useEffect } from "react";
import { useGoalPod } from "../../context/GoalPodContext";
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, BarChart2, Loader2 } from "lucide-react";
import { analyticsService } from "../../services/analytics";

export default function AnalyticsView() {
  const { mode } = useGoalPod();
  const [dateRange, setDateRange] = useState("30d");
  const [weeklyCompletionData, setWeeklyCompletionData] = useState<any[]>([]);
  const [podComparisonData, setPodComparisonData] = useState<any[]>([]);
  const [sprintPerformanceData, setSprintPerformanceData] = useState<any[]>([]);
  const [teamContributionData, setTeamContributionData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      const data = await analyticsService.getAnalytics();
      if (data) {
        setWeeklyCompletionData(data.weeklyCompletion || []);
        setPodComparisonData(data.podComparison || []);
        setSprintPerformanceData(data.sprintPerformance || []);
        setTeamContributionData(data.teamContribution || []);
      }
      setLoading(false);
    };
    fetchAnalytics();
  }, [mode, dateRange]);

  if (loading) {
    return (
      <div className={`flex flex-col items-center justify-center py-20 font-medium text-[14px] ${
        mode === "goal" ? "text-[#12251C]/60" : "text-slate-500"
      }`}>
        <Loader2 className={`w-5 h-5 animate-spin mb-2 ${
          mode === "goal" ? "text-[#1F4A38]" : "text-cyan-600"
        }`} />
        <span>Loading Analytics Hub...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Filters Row */}
      <div className={`flex justify-between items-center pb-4 ${
        mode === "goal" 
          ? "border-b border-[#D9D2BF]" 
          : "border-b border-slate-100 dark:border-slate-800/80"
      }`}>
        <div>
          <h3 className={`text-[17px] font-extrabold ${
            mode === "goal" ? "text-[#12251C] font-serif" : "text-slate-900 dark:text-white font-heading"
          }`}>Analytics Hub</h3>
          <p className={`text-[12.5px] mt-0.5 font-medium ${
            mode === "goal" ? "text-[#12251C]/70 font-sans" : "text-slate-450"
          }`}>Detailed progress charts, velocity indexes, and completion analytics.</p>
        </div>
        
        <div>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className={
              mode === "goal"
                ? "bg-white border border-[#D9D2BF] rounded-full px-4 py-2 text-[12.5px] font-bold text-[#12251C] focus:outline-none focus:border-[#1F4A38] shadow-xs cursor-pointer font-sans"
                : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2 text-[12.5px] font-bold dark:text-white focus:outline-none focus:border-purple-500 shadow-sm cursor-pointer"
            }
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="all">All Time</option>
          </select>
        </div>
      </div>

      {mode === "goal" ? (
        // GOAL MODE ANALYTICS
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Weekly Habit Completion Chart */}
            <div className="bg-white border border-[#D9D2BF] p-6 rounded-2xl space-y-4 shadow-xs">
              <span className="text-[14px] font-serif font-bold text-[#12251C] flex items-center gap-1.5">
                <BarChart2 className="w-4.5 h-4.5 text-[#1F4A38]" /> Weekly Habit Completion (%)
              </span>
              <div className="h-60 text-[11px] font-bold text-[#12251C]/60 font-sans">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyCompletionData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EBE5D2" />
                    <XAxis dataKey="name" stroke="#7A8F82" tickLine={false} />
                    <YAxis stroke="#7A8F82" tickLine={false} domain={[0, 100]} />
                    <Tooltip cursor={{ fill: "rgba(31,74,56,0.06)" }} contentStyle={{ backgroundColor: "#FFFFFF", borderColor: "#D9D2BF", borderRadius: "12px", color: "#12251C" }} />
                    <Bar dataKey="completion" fill="#1F4A38" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Mood Trend Analysis Chart */}
            <div className="bg-white border border-[#D9D2BF] p-6 rounded-2xl space-y-4 shadow-xs">
              <span className="text-[14px] font-serif font-bold text-[#12251C] flex items-center gap-1.5">
                <TrendingUp className="w-4.5 h-4.5 text-[#1F4A38]" /> Mood Trend (Scale 1-5)
              </span>
              <div className="h-60 text-[11px] font-bold text-[#12251C]/60 font-sans">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weeklyCompletionData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EBE5D2" />
                    <XAxis dataKey="name" stroke="#7A8F82" tickLine={false} />
                    <YAxis stroke="#7A8F82" tickLine={false} domain={[1, 5]} />
                    <Tooltip contentStyle={{ backgroundColor: "#FFFFFF", borderColor: "#D9D2BF", borderRadius: "12px", color: "#12251C" }} />
                    <Line type="monotone" dataKey="moodValue" stroke="#5F8F6B" strokeWidth={2.5} activeDot={{ r: 6, fill: "#F2C230", stroke: "#1F4A38", strokeWidth: 2 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* Pod Comparison Chart */}
          <div className="bg-white border border-[#D9D2BF] p-6 rounded-2xl space-y-4 shadow-xs">
            <span className="text-[14px] font-serif font-bold text-[#12251C]">Active Pod Comparison</span>
            <div className="h-60 text-[11px] font-bold text-[#12251C]/60 font-sans">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={podComparisonData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#EBE5D2" />
                  <XAxis type="number" stroke="#7A8F82" tickLine={false} />
                  <YAxis dataKey="name" type="category" stroke="#7A8F82" tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#FFFFFF", borderColor: "#D9D2BF", borderRadius: "12px", color: "#12251C" }} />
                  <Legend />
                  <Bar dataKey="completion" fill="#1F4A38" name="Completion Rate (%)" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="streak" fill="#F2C230" name="Shared Streak (Days)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      ) : (
        // PROJECT MODE ANALYTICS
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Sprint performance & velocity (7 cols) */}
            <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 p-6 rounded-3xl space-y-4">
              <span className="text-[13px] font-heading font-extrabold text-slate-950 dark:text-white flex items-center gap-1">
                <BarChart2 className="w-4.5 h-4.5 text-cyan-600" /> Sprint Performance (Committed vs Completed Tasks)
              </span>
              <div className="h-64 text-[11px] font-bold text-slate-400 font-mono">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sprintPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="sprint" stroke="#94a3b8" tickLine={false} />
                    <YAxis stroke="#94a3b8" tickLine={false} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="committed" fill="#94a3b8" name="Committed Tasks" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="completed" fill="#06b6d4" name="Completed Tasks" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Team Contribution Ratio (5 cols) */}
            <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 p-6 rounded-3xl space-y-4">
              <span className="text-[13px] font-heading font-extrabold text-slate-950 dark:text-white">Tasks Contribution Share</span>
              <div className="h-64 flex flex-col justify-between">
                <div className="h-44 text-[11px] font-bold text-slate-400">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={teamContributionData}
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={65}
                        paddingAngle={3}
                        dataKey="tasks"
                      >
                        {teamContributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                
                {/* Custom Legends */}
                <div className="grid grid-cols-2 gap-2 text-[11.5px] font-bold text-slate-500">
                  {teamContributionData.map((d) => (
                    <div key={d.name} className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                      <span>{d.name}: {d.tasks} tasks</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
