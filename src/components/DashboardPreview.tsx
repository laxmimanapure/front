import { motion } from "framer-motion";
import { 
  Sparkles, CheckCircle2, TrendingUp, Play, Award
} from "lucide-react";

export default function DashboardPreview() {
  return (
    <div className="relative w-full min-h-[480px] md:h-[550px] lg:h-[650px] flex items-center justify-center py-8 md:py-0">
      {/* Background soft glowing blur effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 via-cyan-500/5 to-pink-500/10 rounded-3xl blur-3xl -z-10" />

      {/* Main Base Card: Project Workspace (Kanban / Weekly Activity combo) */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="w-[95%] md:w-[85%] min-h-[400px] md:h-[400px] bg-white/90 border border-slate-200/80 rounded-2xl shadow-[0_20px_50px_rgba(124,58,237,0.06)] p-4 sm:p-6 backdrop-blur-md relative overflow-hidden"
      >
        {/* Top workspace bar */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
            <span className="text-[12px] font-medium text-slate-400 ml-2 font-mono">workspace / pod-alpha</span>
          </div>
          <div className="flex gap-1">
            <span className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-[10px] font-bold">JD</span>
            <span className="w-6 h-6 rounded-full bg-cyan-100 text-cyan-600 flex items-center justify-center text-[10px] font-bold">AM</span>
            <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-[10px] font-bold">+3</span>
          </div>
        </div>

        {/* Mini Kanban Inside Workspace */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase mb-3 block">In Progress (2)</span>
            <div className="space-y-3">
              <div className="bg-slate-50 border border-slate-200/40 p-3.5 rounded-xl">
                <span className="text-[13px] font-semibold text-slate-800 block">AI Engine Integration</span>
                <span className="text-[11px] text-slate-500 mt-1 block">Connect OpenAI with task queue</span>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-md font-semibold">High</span>
                  <span className="text-[10px] text-slate-400">Due Tomorrow</span>
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200/40 p-3.5 rounded-xl opacity-60">
                <span className="text-[13px] font-semibold text-slate-800 block">Dashboard Design</span>
                <span className="text-[11px] text-slate-500 mt-1 block">Refine dark mode switches</span>
              </div>
            </div>
          </div>
          <div>
            <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase mb-3 block">Done (1)</span>
            <div className="bg-slate-50 border border-slate-200/40 p-3.5 rounded-xl">
              <span className="text-[13px] font-semibold text-slate-800 line-through text-slate-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                Vite Setup & Linting
              </span>
              <span className="text-[11px] text-slate-400 mt-1 block line-through">Configure typescript compilers</span>
              <div className="flex items-center justify-between mt-3">
                <span className="text-[10px] bg-green-50 text-green-700 px-2 py-0.5 rounded-md font-semibold">Completed</span>
                <span className="text-[10px] text-slate-400">Today</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating Card 1: AI Coach (Floats Top Right) */}
      <motion.div 
        initial={{ opacity: 0, x: 30, y: -20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="hidden md:block absolute top-8 right-0 md:right-4 w-[280px] bg-white border border-slate-200/70 p-4.5 rounded-2xl shadow-[0_15px_30px_rgba(139,92,246,0.06)] animate-float-slow backdrop-blur-md z-10"
      >
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-sm shrink-0">
            <Sparkles className="w-4 h-4 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[12px] font-bold text-slate-900">AI Accountability Coach</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            </div>
            <p className="text-[12.5px] text-slate-600 mt-1.5 leading-relaxed">
              "Sarah is on a 5-day habit streak! You need 15 XP to beat her. Start your 20m focus block now?"
            </p>
            <div className="flex gap-2 mt-3.5">
              <button className="flex items-center gap-1 text-[11px] font-semibold text-white bg-slate-900 hover:bg-purple-600 transition-colors px-3 py-1.5 rounded-lg shadow-sm">
                <Play className="w-3 h-3 fill-current text-white" />
                Start block
              </button>
              <button className="text-[11px] font-semibold text-slate-500 hover:text-slate-950 px-2 py-1.5 rounded-lg border border-slate-200 bg-white">
                Snooze
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating Card 2: Analytics & Weekly Chart (Floats Bottom Left) */}
      <motion.div 
        initial={{ opacity: 0, x: -30, y: 30 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="hidden md:block absolute bottom-6 left-0 md:left-4 w-[290px] bg-white border border-slate-200/70 p-5 rounded-2xl shadow-[0_15px_30px_rgba(6,182,212,0.06)] animate-float backdrop-blur-md z-10"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Weekly Progress</span>
            <h4 className="text-[20px] font-bold text-slate-900 mt-0.5">84.2%</h4>
          </div>
          <span className="flex items-center gap-0.5 text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded text-[11px] font-bold">
            <TrendingUp className="w-3.5 h-3.5" />
            +12.4%
          </span>
        </div>

        {/* SVG Sparkline chart */}
        <div className="h-16 w-full mt-2">
          <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <path
              d="M0,25 Q15,10 30,18 T60,5 T90,12 T100,2 L100,30 L0,30 Z"
              fill="url(#chartGradient)"
            />
            <path
              d="M0,25 Q15,10 30,18 T60,5 T90,12 T100,2"
              fill="none"
              stroke="#8B5CF6"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Pulsing indicator node */}
            <circle cx="100" cy="2" r="2.5" fill="#8B5CF6" />
            <circle cx="100" cy="2" r="5" fill="#8B5CF6" className="animate-ping" opacity="0.4" />
          </svg>
        </div>

        <div className="flex justify-between items-center mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-400">
          <span>Mon</span>
          <span>Wed</span>
          <span>Fri</span>
          <span>Sun</span>
        </div>
      </motion.div>

      {/* Floating Card 3: Pod Leaderboard (Floats Top Left) */}
      <motion.div 
        initial={{ opacity: 0, x: -40, y: -30 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="hidden md:block absolute top-12 left-0 md:left-10 w-[220px] bg-white border border-slate-200/70 p-4 rounded-xl shadow-[0_10px_25px_rgba(236,72,153,0.05)] animate-float-fast backdrop-blur-md z-10"
      >
        <div className="flex items-center justify-between mb-3.5">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-pink-500" />
            Leaderboard
          </span>
          <span className="text-[10px] text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded font-semibold">Pod Alpha</span>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[12px]">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-400 w-3">1</span>
              <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center font-bold text-[10px] text-purple-600">S</div>
              <span className="font-medium text-slate-700">Sarah</span>
            </div>
            <span className="font-bold text-slate-900 font-mono text-[11px]">2,450 XP</span>
          </div>

          <div className="flex items-center justify-between text-[12px] bg-purple-50/50 p-1 rounded-lg border border-purple-100/40">
            <div className="flex items-center gap-2">
              <span className="font-bold text-purple-600 w-3">2</span>
              <div className="w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-[10px]">U</div>
              <span className="font-bold text-slate-950">You</span>
            </div>
            <span className="font-bold text-purple-600 font-mono text-[11px]">2,435 XP</span>
          </div>

          <div className="flex items-center justify-between text-[12px]">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-400 w-3">3</span>
              <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center font-bold text-[10px] text-cyan-600">D</div>
              <span className="font-medium text-slate-700">David</span>
            </div>
            <span className="font-bold text-slate-900 font-mono text-[11px]">2,110 XP</span>
          </div>
        </div>
      </motion.div>

      {/* Floating Card 4: Project Health Progress Ring & Heatmap (Floats Bottom Right) */}
      <motion.div 
        initial={{ opacity: 0, x: 40, y: 40 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="hidden md:block absolute bottom-4 right-0 md:right-8 w-[240px] bg-white border border-slate-200/70 p-4.5 rounded-xl shadow-[0_15px_30px_rgba(0,0,0,0.03)] animate-float-slow backdrop-blur-md z-10"
      >
        <div className="flex items-center gap-3">
          {/* SVG Progress Ring */}
          <div className="relative w-11 h-11 shrink-0">
            <svg className="w-full h-full" viewBox="0 0 36 36">
              <path
                className="text-slate-100"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-cyan-500"
                strokeDasharray="94, 100"
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[10px] font-bold text-slate-800">94%</span>
            </div>
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Project Health</span>
            <span className="text-[13px] font-bold text-slate-800 mt-0.5 block">Perfect Streak</span>
          </div>
        </div>

        {/* Small Habit Calendar Heatmap */}
        <div className="mt-3.5 pt-3.5 border-t border-slate-100">
          <span className="text-[10px] font-bold text-slate-400 mb-2 block uppercase tracking-wider">Habit Check-Ins</span>
          <div className="grid grid-cols-7 gap-1">
            {/* Draw 21 mini colored squares */}
            {[
              2, 3, 0, 1, 3, 3, 2,
              3, 2, 3, 0, 2, 3, 3,
              3, 3, 1, 3, 2, 3, 4
            ].map((intensity, index) => {
              const colors = [
                "bg-slate-100",
                "bg-purple-100",
                "bg-purple-300",
                "bg-purple-500",
                "bg-cyan-400"
              ];
              return (
                <div 
                  key={index} 
                  className={`w-3.5 h-3.5 rounded-sm ${colors[intensity]} transition-colors duration-300 hover:scale-110`} 
                />
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
