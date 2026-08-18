import { motion } from "framer-motion";
import { Users, CheckCircle2, Trophy, Bot } from "lucide-react";

export default function GoalMode() {
  return (
    <section id="goal-mode" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[12px] font-bold tracking-widest text-purple-600 uppercase bg-purple-50 px-3.5 py-1.5 rounded-full">
            01. GOAL MODE
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 mt-4 tracking-tight">
            Build habits. Stay accountable.
          </h2>
          <p className="text-slate-500 text-lg mt-4 leading-relaxed">
            Pods combine psychology and AI coaching. Build life-changing routines alongside colleagues, friends, or teams.
          </p>
        </div>

        <div className="space-y-8">
          
          {/* 1. Large Feature Card: AI Coaching & Text Reflections (Unified Horizontal Split Card) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-purple-50/30 dark:bg-purple-950/10 border border-purple-100/60 dark:border-purple-900/30 rounded-[2.5rem] p-8 md:p-12 hover:shadow-[0_20px_35px_rgba(0,0,0,0.015)] transition-all duration-300"
          >
            <div className="lg:col-span-6 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100/50 dark:bg-purple-900/40 border border-purple-200/50 dark:border-purple-800 rounded-full">
                <Bot className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-purple-700 dark:text-purple-400">Co-pilot Support</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
                AI Coach & Accountability Insight
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-[14.5px] leading-relaxed">
                Log progress with ease. Our AI Coach companion automatically analyzes check-in consistency, logs milestone achievements, prompts streaking members, and provides supportive, real-time motivational reflections instantly.
              </p>
              <div className="flex flex-wrap gap-4 text-[12.5px] font-bold text-purple-650 dark:text-purple-455">
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Consistency Milestones</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Personalized coaching responses</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              {/* AI Insight widget */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-805 p-5 rounded-3xl shadow-xs space-y-3">
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-extrabold uppercase tracking-wider">
                  <span>Daily Habit Consistency</span>
                  <span className="text-purple-650 dark:text-purple-400">92% Consistent</span>
                </div>
                <div className="flex items-center gap-2.5 py-1.5">
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                    <div className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full w-[92%]" />
                  </div>
                  <span className="text-[12px] font-bold text-slate-700 dark:text-slate-350 ml-2 font-mono">92%</span>
                </div>
              </div>

              {/* Chat response widget */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800 p-5 rounded-3xl shadow-xs text-left text-[12.5px] leading-relaxed text-slate-650 dark:text-slate-350">
                <div className="flex items-center gap-1.5 font-extrabold text-purple-600 dark:text-purple-400 mb-2">
                  <Bot className="w-4 h-4" /> Coach Agent
                </div>
                "Awesome session! I've marked your coding milestone as completed. Let's make sure we review the dashboard component tomorrow."
              </div>
            </div>
          </motion.div>

          {/* 2. Row of Two Medium Feature Cards (Social Pods & Leaderboards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Social Pods */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-emerald-50/20 dark:bg-emerald-950/10 border border-emerald-100/50 dark:border-emerald-900/30 p-8 rounded-[2.2rem] flex flex-col justify-between hover:shadow-[0_20px_35px_rgba(0,0,0,0.015)] transition-all duration-300 min-h-[300px] text-left"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100/50 dark:bg-emerald-900/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-heading font-extrabold text-slate-900 dark:text-white">Social Pods</h3>
                <p className="text-slate-500 dark:text-slate-400 text-[13.5px] leading-relaxed">
                  Join or build mini-circles of 4-6 members. Share habits, view daily activity feeds, and receive updates when friends check in.
                </p>
              </div>
              <div className="flex -space-x-2 mt-6 overflow-hidden">
                {["JD", "AM", "KP", "TL"].map((name, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center text-[10px] font-bold text-white ${
                    i === 0 ? "bg-purple-500" : i === 1 ? "bg-cyan-500" : i === 2 ? "bg-pink-500" : "bg-indigo-500"
                  }`}>
                    {name}
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[10px] font-medium text-slate-500">
                  +3
                </div>
              </div>
            </motion.div>

            {/* Pod Leaderboards */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-amber-50/20 dark:bg-amber-950/10 border border-amber-100/50 dark:border-amber-900/30 p-8 rounded-[2.2rem] flex flex-col justify-between hover:shadow-[0_20px_35px_rgba(0,0,0,0.015)] transition-all duration-300 min-h-[300px] text-left"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-2xl bg-amber-100/50 dark:bg-amber-900/40 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                  <Trophy className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-heading font-extrabold text-slate-900 dark:text-white">Pod Leaderboards</h3>
                <p className="text-slate-500 dark:text-slate-400 text-[13.5px] leading-relaxed">
                  Stay motivated through friendly competition. Climb Pod ranking systems based on check-ins and goal completions.
                </p>
              </div>
              <div className="mt-6 space-y-2.5 bg-white dark:bg-slate-900/60 p-3 rounded-2xl border border-slate-100 dark:border-slate-850">
                <div className="flex justify-between text-[11.5px] items-center">
                  <span className="text-slate-500 dark:text-slate-400 font-bold">1st. Alex (320 XP)</span>
                  <span className="text-slate-400 font-medium">🔥 12 day streak</span>
                </div>
                <div className="flex justify-between text-[11.5px] items-center">
                  <span className="text-purple-650 dark:text-purple-400 font-extrabold">You (285 XP)</span>
                  <span className="text-purple-600 dark:text-purple-400 font-bold bg-purple-50 dark:bg-purple-950/60 px-2 py-0.5 rounded">2nd Place</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 3. Row of Four Smaller Interactive Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Daily Check-Ins */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="p-6 rounded-[2rem] bg-sky-50/20 dark:bg-slate-900 border border-sky-100/50 dark:border-slate-850 flex flex-col justify-between min-h-[220px] text-left hover:shadow-[0_15px_30px_rgba(0,0,0,0.015)] transition-all duration-300"
            >
              <div>
                <span className="text-[9.5px] font-extrabold uppercase tracking-wider text-slate-400 block mb-3">Streaks</span>
                <h4 className="text-[16px] font-heading font-extrabold text-slate-900 dark:text-white">Daily Check-Ins</h4>
                <p className="text-slate-500 dark:text-slate-400 text-[12.5px] leading-relaxed mt-2">
                  Log your progress in one click and share streaks with your pod partners.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2 bg-white dark:bg-slate-950 p-2 border border-slate-100 dark:border-slate-850 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="text-[11.5px] font-bold text-slate-700 dark:text-slate-350 truncate">Read 10 pages</span>
              </div>
            </motion.div>

            {/* Visual Habit Calendar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="p-6 rounded-[2rem] bg-purple-50/20 dark:bg-slate-900 border border-purple-100/40 dark:border-slate-850 flex flex-col justify-between min-h-[220px] text-left hover:shadow-[0_15px_30px_rgba(0,0,0,0.015)] transition-all duration-300"
            >
              <div>
                <span className="text-[9.5px] font-extrabold uppercase tracking-wider text-slate-400 block mb-3">Visual</span>
                <h4 className="text-[16px] font-heading font-extrabold text-slate-900 dark:text-white">Consistency Calendar</h4>
                <p className="text-slate-500 dark:text-slate-400 text-[12.5px] leading-relaxed mt-2">
                  Track consistency patterns with heatmaps.
                </p>
              </div>
              <div className="mt-4 flex gap-1 bg-white dark:bg-slate-950 p-2.5 border border-slate-100 dark:border-slate-850 rounded-xl justify-center">
                {[1, 2, 3, 0, 3, 2, 3].map((val, i) => (
                  <div key={i} className={`w-3.5 h-3.5 rounded-xs shrink-0 ${
                    val === 3 ? "bg-purple-500" : val === 2 ? "bg-purple-300" : val === 1 ? "bg-purple-100" : "bg-slate-100 dark:bg-slate-800"
                  }`} />
                ))}
              </div>
            </motion.div>

            {/* XP & Level System */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="p-6 rounded-[2rem] bg-amber-50/20 dark:bg-slate-900 border border-amber-100/40 dark:border-slate-850 flex flex-col justify-between min-h-[220px] text-left hover:shadow-[0_15px_30px_rgba(0,0,0,0.015)] transition-all duration-300"
            >
              <div>
                <span className="text-[9.5px] font-extrabold uppercase tracking-wider text-slate-400 block mb-3">Gamified</span>
                <h4 className="text-[16px] font-heading font-extrabold text-slate-900 dark:text-white">XP Tiers</h4>
                <p className="text-slate-500 dark:text-slate-400 text-[12.5px] leading-relaxed mt-2">
                  Earn experience points for checking in and level up.
                </p>
              </div>
              <div className="mt-4 bg-white dark:bg-slate-950 p-2.5 border border-slate-100 dark:border-slate-850 rounded-xl space-y-1.5">
                <div className="flex justify-between text-[8.5px] font-bold text-slate-400">
                  <span>LEVEL 4</span>
                  <span>85%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-850 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-purple-500 h-full w-[85%]" />
                </div>
              </div>
            </motion.div>

            {/* Shared Goals */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="p-6 rounded-[2rem] bg-emerald-50/20 dark:bg-slate-900 border border-emerald-100/40 dark:border-slate-850 flex flex-col justify-between min-h-[220px] text-left hover:shadow-[0_15px_30px_rgba(0,0,0,0.015)] transition-all duration-300"
            >
              <div>
                <span className="text-[9.5px] font-extrabold uppercase tracking-wider text-slate-400 block mb-3">Collab</span>
                <h4 className="text-[16px] font-heading font-extrabold text-slate-900 dark:text-white">Shared Goals</h4>
                <p className="text-slate-500 dark:text-slate-400 text-[12.5px] leading-relaxed mt-2">
                  Create collaborative multi-stage objectives with your team.
                </p>
              </div>
              <div className="mt-4 bg-white dark:bg-slate-950 p-2.5 border border-slate-100 dark:border-slate-850 rounded-xl space-y-1.5">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="font-bold text-slate-700 dark:text-slate-350">Launch MVP</span>
                  <span className="text-slate-400">68%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-850 h-1 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[68%]" />
                </div>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
