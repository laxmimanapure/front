import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

export default function AnalyticsDashboard() {
  const [activeMetric, setActiveMetric] = useState<"xp" | "tasks" | "consistency">("xp");

  const metrics = [
    { id: "xp", label: "XP Earned", value: "14,820", trend: "+18%", desc: "Pod experience points" },
    { id: "tasks", label: "Tasks Completed", value: "348", trend: "+24%", desc: "Sprint tickets closed" },
    { id: "consistency", label: "Consistency Score", value: "94.2%", trend: "+5.1%", desc: "Daily streak consistency" }
  ];

  // Dummy chart paths based on selected metric
  const chartPaths: Record<string, string> = {
    xp: "M0,60 Q15,40 30,55 T60,20 T90,35 T120,10 T150,45 T180,5 T210,30 T240,15 T270,40 T300,8",
    tasks: "M0,70 Q15,65 30,45 T60,50 T90,30 T120,40 T150,15 T180,25 T210,12 T240,8 T270,5 T300,2",
    consistency: "M0,45 Q15,40 30,38 T60,35 T90,32 T120,25 T150,28 T180,22 T210,15 T240,12 T270,10 T300,5"
  };

  const chartGradients: Record<string, string> = {
    xp: "url(#purpleGradient)",
    tasks: "url(#cyanGradient)",
    consistency: "url(#pinkGradient)"
  };

  return (
    <section id="analytics" className="py-24 bg-slate-50/50 relative overflow-hidden">
      {/* Light mesh background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-100/15 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[12px] font-bold tracking-widest text-purple-600 uppercase bg-purple-50 px-3.5 py-1.5 rounded-full">
            04. DYNAMIC ANALYTICS
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 mt-4 tracking-tight">
            Intelligent statistics at a glance.
          </h2>
          <p className="text-slate-500 text-lg mt-4 leading-relaxed">
            Monitor personal habits and team sprint performance in real time. Dive deep with automated charts and progress rings.
          </p>
        </div>

        {/* Analytics Workspace Mock */}
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-[0_20px_50px_rgba(124,58,237,0.03)] p-6 md:p-8">
          
          {/* Metrics Selectors Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {metrics.map((m) => (
              <button
                key={m.id}
                onClick={() => setActiveMetric(m.id as any)}
                className={`p-6 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden ${
                  activeMetric === m.id
                    ? "bg-white border-purple-500 shadow-[0_15px_30px_rgba(124,58,237,0.06)] scale-[1.01]"
                    : "bg-slate-50/50 border-slate-200/40 hover:bg-slate-50 hover:border-slate-300"
                }`}
              >
                <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block">{m.label}</span>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-[28px] font-extrabold text-slate-900 tracking-tight">{m.value}</span>
                  <span className="text-[12px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                    <TrendingUp className="w-3.5 h-3.5" />
                    {m.trend}
                  </span>
                </div>
                <span className="text-[11.5px] text-slate-400 block mt-2.5">{m.desc}</span>

                {/* Subtle active background glow */}
                {activeMetric === m.id && (
                  <div className="absolute right-0 bottom-0 w-24 h-24 bg-purple-500/5 rounded-full blur-xl -mr-6 -mb-6" />
                )}
              </button>
            ))}
          </div>

          {/* Chart & Mini Widgets Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* SVG Interactive Line Chart (Left 8 cols) */}
            <div className="lg:col-span-8 bg-slate-50/50 border border-slate-200/50 p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h4 className="text-[14px] font-bold text-slate-800">Performance Over Time</h4>
                  <span className="text-[11px] text-slate-400">Updates dynamically based on selected index</span>
                </div>
                <div className="flex gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                  <span className="text-[11px] font-medium text-slate-500">Current Iteration</span>
                </div>
              </div>

              {/* Responsive SVG Container */}
              <div className="w-full h-[220px]">
                <svg className="w-full h-full" viewBox="0 0 300 80" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.0" />
                    </linearGradient>
                    <linearGradient id="cyanGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.0" />
                    </linearGradient>
                    <linearGradient id="pinkGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#EC4899" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#EC4899" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Guideline Grids */}
                  <line x1="0" y1="20" x2="300" y2="20" stroke="#F1F5F9" strokeWidth="0.5" />
                  <line x1="0" y1="40" x2="300" y2="40" stroke="#F1F5F9" strokeWidth="0.5" />
                  <line x1="0" y1="60" x2="300" y2="60" stroke="#F1F5F9" strokeWidth="0.5" />

                  {/* Area Fill */}
                  <motion.path
                    d={`${chartPaths[activeMetric]} L300,80 L0,80 Z`}
                    fill={chartGradients[activeMetric]}
                    animate={{ d: `${chartPaths[activeMetric]} L300,80 L0,80 Z` }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  />

                  {/* Line stroke */}
                  <motion.path
                    d={chartPaths[activeMetric]}
                    fill="none"
                    stroke={
                      activeMetric === "xp" 
                        ? "#7C3AED" 
                        : activeMetric === "tasks" 
                        ? "#06B6D4" 
                        : "#EC4899"
                    }
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    animate={{ d: chartPaths[activeMetric] }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  />
                </svg>
              </div>

              {/* Bottom Labels */}
              <div className="flex justify-between items-center text-[10.5px] text-slate-400 pt-4 border-t border-slate-100 mt-2 font-mono">
                <span>WEEK 1</span>
                <span>WEEK 2</span>
                <span>WEEK 3</span>
                <span>WEEK 4</span>
                <span>WEEK 5</span>
              </div>
            </div>

            {/* Mini Progress Widgets & Pie Chart (Right 4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Habit Performance Ring */}
              <div className="bg-slate-50/50 border border-slate-200/50 p-5 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Habit Completion</span>
                  <span className="text-[16px] font-bold text-slate-800 mt-1 block">96% of weekly target</span>
                  <span className="text-[11px] text-slate-400 block mt-1">Streaks maintained perfectly</span>
                </div>
                {/* SVG Progress Ring */}
                <div className="relative w-16 h-16 shrink-0">
                  <svg className="w-full h-full" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#F1F5F9" strokeWidth="3" />
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#7C3AED" strokeWidth="3" 
                            strokeDasharray="96, 100" strokeLinecap="round" transform="rotate(-90 18 18)" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[11px] font-bold text-slate-900">96%</span>
                  </div>
                </div>
              </div>

              {/* Team Performance Segment */}
              <div className="bg-slate-50/50 border border-slate-200/50 p-5 rounded-2xl">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-4">Sprint Share Contribution</span>
                
                <div className="space-y-3">
                  {[
                    { name: "Frontend Dev", share: "45%", color: "bg-purple-500" },
                    { name: "API & Backend", share: "35%", color: "bg-cyan-500" },
                    { name: "Quality Testing", share: "20%", color: "bg-pink-500" }
                  ].map((item, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between items-center text-[12px] font-semibold text-slate-700">
                        <span>{item.name}</span>
                        <span>{item.share}</span>
                      </div>
                      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div className={`h-full ${item.color}`} style={{ width: item.share }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
