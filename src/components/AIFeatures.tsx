import { motion } from "framer-motion";

export default function AIFeatures() {
  return (
    <section id="ai-features" className="py-32 bg-slate-50/40 dark:bg-slate-950 relative overflow-hidden">
      
      {/* Light grid lines backdrop */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Large Visual Split Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Heading & Feature Details */}
          <div className="lg:col-span-6 text-left space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <span className="text-[12px] font-extrabold tracking-widest text-purple-600 uppercase bg-purple-100/50 dark:bg-purple-950/40 px-3.5 py-1.5 rounded-full">
                03. AI INTEGRATION
              </span>
              <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white leading-[1.1] tracking-tight">
                An intelligent co-pilot for your productivity.
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
                GoalPod's core AI layer acts as both coach, coordinator, and sprint manager—helping you move faster, identify consistency bottlenecks, and stay committed.
              </p>
            </motion.div>

            {/* List of sub-features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {[
                { title: "Weekly Reflection", desc: "Get an automated retrospective analyzing bottlenecks." },
                { title: "AI Challenge Generator", desc: "Get habits generated based on active team stats." },
                { title: "AI Task Assignment", desc: "Automate tickets assignment according to members velocity." },
                { title: "Smart Notifications", desc: "Receive reminders right before a key target block." }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="space-y-2 text-left"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-md bg-purple-100 dark:bg-purple-950/60 flex items-center justify-center text-purple-650 dark:text-purple-400 font-extrabold text-[11px]">✓</div>
                    <h4 className="text-[15px] font-heading font-extrabold text-slate-900 dark:text-white">{item.title}</h4>
                  </div>
                  <p className="text-[12.5px] text-slate-450 dark:text-slate-400 leading-normal pl-7">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: 3D Coach Illustration + Floating Cards */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[450px]">
            {/* Background Circle */}
            <div className="absolute w-[360px] h-[360px] rounded-full bg-purple-500/5 dark:bg-purple-950/20 -z-10 animate-pulse" />

            {/* 3D Image Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-80 h-96 rounded-[2.5rem] overflow-hidden border border-purple-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-md relative z-10"
            >
              <img src="/why_ai.jpg" alt="AI coach illustration" className="w-full h-full object-cover filter brightness-[1.01]" />
            </motion.div>

            {/* Floating Widget 1: Challenge card (Top-Left) */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[8%] left-[2%] bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 px-4 py-3 rounded-2xl shadow-lg shadow-slate-950/5 z-20 space-y-1 text-left max-w-[170px]"
            >
              <span className="text-[9px] font-extrabold uppercase tracking-wider text-purple-600 dark:text-purple-450 block">AI CHALLENGE</span>
              <span className="text-[12px] font-heading font-extrabold text-slate-900 dark:text-white block">Coding Sprint</span>
              <span className="text-[9.5px] text-slate-450 font-bold block">+150 XP Reward</span>
            </motion.div>

            {/* Floating Widget 2: Weekly Review (Bottom-Right) */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-[8%] right-[2%] bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 px-4 py-3.5 rounded-2xl shadow-lg shadow-slate-950/5 z-20 space-y-1.5 text-left max-w-[190px]"
            >
              <div className="flex justify-between items-center text-[9px] font-extrabold uppercase tracking-wider text-emerald-650 dark:text-emerald-400">
                <span>WEEKLY REFLECTION</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              </div>
              <p className="text-[11.5px] text-slate-550 dark:text-slate-400 leading-normal">
                Consistency is up by <span className="font-extrabold text-emerald-600 dark:text-emerald-400">+12%</span> this week. Keep it up!
              </p>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
