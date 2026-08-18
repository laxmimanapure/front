import { motion } from "framer-motion";
import { Bot, Zap, Target } from "lucide-react";

export default function AICoachSection() {
  return (
    <section id="ai-coach" className="py-20 bg-slate-50/40 dark:bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Visual Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: 3D Coach Illustration + Interactive Dialogue Bubble (Ruang Edit style) */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center min-h-[450px]">
            {/* Background Blob */}
            <div className="absolute w-[360px] h-[360px] rounded-full bg-purple-500/5 dark:bg-purple-950/20 -z-10 animate-pulse" />

            {/* 3D Image Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-full max-w-[340px] h-96 rounded-[2.5rem] overflow-hidden border border-purple-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-md relative z-10"
            >
              <img src="/why_ai.jpg" alt="AI coach illustration" className="w-full h-full object-cover filter brightness-[1.01]" />
            </motion.div>

            {/* Simulated Chat Dialogue Widgets */}
            {/* Coach statement (Floats Top Right) */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:block absolute top-[8%] -right-[5%] md:right-0 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 p-4.5 rounded-2xl shadow-lg shadow-slate-950/5 z-20 space-y-1.5 text-left max-w-[210px]"
            >
              <div className="flex items-center gap-1 text-[10.5px] font-extrabold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                <Bot className="w-3.5 h-3.5" />
                <span>Coach Agent</span>
              </div>
              <p className="text-[12px] text-slate-700 dark:text-slate-350 leading-relaxed font-sans font-medium">
                "You are falling behind your goal this week. Try a 15-minute sprint today."
              </p>
            </motion.div>

            {/* Stats statement (Floats Bottom Left) */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="hidden sm:block absolute bottom-[10%] -left-[5%] md:left-4 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 px-4.5 py-3.5 rounded-2xl shadow-lg shadow-slate-950/5 z-20 text-left max-w-[190px] space-y-1"
            >
              <span className="text-[9px] font-extrabold uppercase tracking-wider text-emerald-650 dark:text-emerald-400 block font-mono">INSIGHTS</span>
              <span className="text-[12px] font-heading font-extrabold text-slate-900 dark:text-white block">92% Consistent</span>
              <p className="text-[10px] text-slate-400 leading-normal">Your Pod is leading the developer weekly sprint ranks!</p>
            </motion.div>
          </div>

          {/* Right Column: Heading / Copy */}
          <div className="lg:col-span-6 text-left space-y-6">
            <span className="text-[11px] font-extrabold tracking-widest text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-3 py-1.5 rounded-full uppercase">
              AI ASSISTANT & COACH
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white leading-[1.1] tracking-tight">
              A personal AI Coach <br className="hidden sm:inline" />
              dedicated to you.
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
              No generic reminders. GoalPod AI parses your daily check-in habits and team sprint data to generate context-aware suggestions, suggest task sprints, rescue streaking counts, and offer encouragement before targets fail.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900/40 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                  <Zap className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="text-[15px] font-heading font-extrabold text-slate-900 dark:text-white leading-normal">Micro-Sprint Tasks</h4>
                  <p className="text-[13px] text-slate-400 leading-normal">Get massive tasks automatically split into small coding sprints customized to your speed.</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-sky-50 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900/40 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0">
                  <Target className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="text-[15px] font-heading font-extrabold text-slate-900 dark:text-white leading-normal">Consistency Indices</h4>
                  <p className="text-[13px] text-slate-400 leading-normal">Predict targets failure risk with AI projections based on historical commitments.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
