import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, KanbanSquare, Calendar, Users, CheckCircle2
} from "lucide-react";

export default function ProjectMode() {
  const [activeTab, setActiveTab] = useState<"breakdown" | "sprint" | "timeline">("breakdown");

  const tabs = [
    { id: "breakdown", name: "AI Task Breakdown", icon: <Sparkles className="w-4 h-4" /> },
    { id: "sprint", name: "AI Sprint Planner", icon: <KanbanSquare className="w-4 h-4" /> },
    { id: "timeline", name: "Timeline & Milestones", icon: <Calendar className="w-4 h-4" /> }
  ];

  return (
    <section id="project-mode" className="py-24 bg-slate-50/50 relative overflow-hidden">
      {/* Mesh gradients & Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-100/25 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Context & Tabs */}
          <div className="lg:col-span-5">
            <span className="text-[12px] font-bold tracking-widest text-purple-600 uppercase bg-purple-50 px-3.5 py-1.5 rounded-full">
              02. PROJECT MODE
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 mt-4 tracking-tight">
              Manage projects. Speed up execution.
            </h2>
            <p className="text-slate-500 text-lg mt-4 leading-relaxed">
              Step away from chaotic spreadsheets. Run developer sprints locally in your browser. GoalPod provides interactive sprint planners, automated task breakdowns, standup templates, and project health metrics synced directly to your browser's local storage.
            </p>

            <div className="mt-10 space-y-3">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-white dark:bg-slate-900 border-purple-200 dark:border-purple-900 shadow-sm text-purple-650 dark:text-purple-400 font-extrabold"
                      : "bg-transparent border-slate-200/40 dark:border-slate-850 hover:bg-slate-100/50 dark:hover:bg-slate-900/40 text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                      activeTab === tab.id ? "bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-450" : "bg-slate-100 dark:bg-slate-900 text-slate-500"
                    }`}>
                      {tab.icon}
                    </div>
                    <span className="text-[14px]">{tab.name}</span>
                  </div>
                  <span className={`w-1.5 h-1.5 rounded-full bg-purple-500 transition-opacity duration-300 ${
                    activeTab === tab.id ? "opacity-100" : "opacity-0"
                  }`} />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Dashboard Mock */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-[2.2rem] shadow-[0_20px_40px_rgba(0,0,0,0.015)] p-6 min-h-[420px] flex flex-col justify-between relative overflow-hidden">
              
              {/* Window chrome header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  </div>
                  <span className="text-[12px] font-bold text-slate-900 border-l border-slate-200 pl-3">Project: goalpod-webapp</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Sprint active</span>
                </div>
              </div>

              {/* Changing content panels */}
              <div className="flex-1">
                <AnimatePresence mode="wait">
                  {activeTab === "breakdown" && (
                    <motion.div
                      key="breakdown"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between bg-purple-50/50 border border-purple-100/60 p-3.5 rounded-xl">
                        <div className="flex items-center gap-2.5">
                          <Sparkles className="w-4 h-4 text-purple-600 shrink-0" />
                          <span className="text-[13px] font-bold text-slate-900">AI Prompt Breakdown:</span>
                        </div>
                        <span className="text-[10px] text-purple-600 bg-purple-100 px-2 py-0.5 rounded font-bold uppercase font-mono">1.2s process</span>
                      </div>
                      
                      <div className="border border-slate-200/40 bg-slate-50/30 p-4 rounded-xl space-y-3.5">
                        <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block">Generated Subtasks</span>
                        
                        <div className="space-y-2.5">
                          {[
                            { name: "Scaffold Stripe webhook endpoints in Node", duration: "2 hrs", code: "API" },
                            { name: "Draft webhook database schema (Supabase)", duration: "1.5 hrs", code: "Database" },
                            { name: "Map payload types & unit test webhook receiver", duration: "3 hrs", code: "Testing" }
                          ].map((subtask, idx) => (
                            <div key={idx} className="flex items-center justify-between bg-white border border-slate-200/50 p-2.5 rounded-lg shadow-sm">
                              <div className="flex items-center gap-2">
                                <span className="w-5 h-5 rounded-md bg-purple-50 text-purple-600 flex items-center justify-center text-[10px] font-bold">
                                  {idx + 1}
                                </span>
                                <span className="text-[12.5px] font-medium text-slate-700">{subtask.name}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-semibold">{subtask.code}</span>
                                <span className="text-[11px] text-slate-400 font-mono">{subtask.duration}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "sprint" && (
                    <motion.div
                      key="sprint"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="grid grid-cols-1 md:grid-cols-3 gap-3.5"
                    >
                      {/* Backlog Column */}
                      <div className="bg-slate-50/70 border border-slate-200/40 p-3 rounded-xl">
                        <span className="text-[10px] font-bold text-slate-400 block mb-3 uppercase tracking-wider">Backlog (1)</span>
                        <div className="bg-white border border-slate-200/60 p-2.5 rounded-lg shadow-sm">
                          <span className="text-[11.5px] font-bold text-slate-800 block">Dark theme toggle</span>
                          <span className="text-[10px] text-slate-400 mt-1 block">UI Polish</span>
                        </div>
                      </div>

                      {/* Active Sprint Column */}
                      <div className="bg-slate-50/70 border border-slate-200/40 p-3 rounded-xl">
                        <span className="text-[10px] font-bold text-purple-500 block mb-3 uppercase tracking-wider">Active (2)</span>
                        <div className="space-y-2">
                          <div className="bg-white border border-slate-200/60 p-2.5 rounded-lg shadow-sm border-l-3 border-l-purple-500">
                            <span className="text-[11.5px] font-bold text-slate-800 block">Payment gateway integration</span>
                            <span className="text-[10px] bg-purple-50 text-purple-600 px-1.5 py-0.2 mt-2 inline-block rounded text-[9px] font-semibold">Sprint 4</span>
                          </div>
                          <div className="bg-white border border-slate-200/60 p-2.5 rounded-lg shadow-sm">
                            <span className="text-[11.5px] font-bold text-slate-800 block">Notification system setup</span>
                          </div>
                        </div>
                      </div>

                      {/* Completed Column */}
                      <div className="bg-slate-50/70 border border-slate-200/40 p-3 rounded-xl">
                        <span className="text-[10px] font-bold text-green-600 block mb-3 uppercase tracking-wider">Completed (1)</span>
                        <div className="bg-white border border-slate-200/60 p-2.5 rounded-lg shadow-sm opacity-55">
                          <span className="text-[11.5px] font-bold text-slate-500 line-through">User login & schemas</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "timeline" && (
                    <motion.div
                      key="timeline"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      {/* Timeline Bars Mock */}
                      <div className="space-y-3.5 pt-2">
                        {[
                          { task: "Database Migrations", start: "w-1/4", width: "w-2/5", bg: "bg-cyan-500/10 border-cyan-500/30 text-cyan-600" },
                          { task: "API Setup", start: "w-2/5", width: "w-1/3", bg: "bg-purple-500/10 border-purple-500/30 text-purple-600" },
                          { task: "Beta Release", start: "w-2/3", width: "w-1/4", bg: "bg-pink-500/10 border-pink-500/30 text-pink-600" }
                        ].map((item, idx) => (
                          <div key={idx} className="grid grid-cols-12 items-center gap-3">
                            <span className="col-span-4 text-[12px] font-semibold text-slate-600 text-right pr-2 truncate">{item.task}</span>
                            <div className="col-span-8 h-8 relative bg-slate-50 rounded-lg flex items-center overflow-hidden border border-slate-100">
                              <div className={`absolute h-full rounded-md border flex items-center justify-center ${item.start} ${item.width} ${item.bg}`}>
                                <span className="text-[9px] font-bold uppercase truncate px-1">{item.task.split(" ")[0]}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Milestone Card */}
                      <div className="bg-emerald-50/50 border border-emerald-100 p-3 rounded-xl flex justify-between items-center mt-6">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span className="text-[12.5px] font-bold text-slate-800">Milestone Met: Database Release</span>
                        </div>
                        <span className="text-[10px] text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded font-bold">Completed August 5</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom Realtime Collaboration Indicator */}
              <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <div className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-purple-500" />
                  <span className="font-medium">3 active developers editing in real-time</span>
                </div>
                <div className="flex -space-x-1.5">
                  <span className="w-5 h-5 rounded-full border border-white bg-purple-500 text-white flex items-center justify-center text-[8px] font-bold">K</span>
                  <span className="w-5 h-5 rounded-full border border-white bg-pink-500 text-white flex items-center justify-center text-[8px] font-bold">M</span>
                  <span className="w-5 h-5 rounded-full border border-white bg-cyan-500 text-white flex items-center justify-center text-[8px] font-bold">J</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
