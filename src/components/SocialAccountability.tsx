import { motion } from "framer-motion";
import { Users, CheckCircle, Flame, ArrowRight, UserPlus, Target } from "lucide-react";

export default function SocialAccountability() {
  const avatars = [
    { name: "Alex", letter: "A", bg: "bg-purple-500", goal: "Completed today's goal ✓", status: "success", detail: "Read 10 pages" },
    { name: "Sarah", letter: "S", bg: "bg-amber-500", goal: "On a 12-day streak 🔥", status: "streak", detail: "Morning workout" },
    { name: "David", letter: "D", bg: "bg-sky-500", goal: "Completed today's goal ✓", status: "success", detail: "Code MVP features" },
    { name: "You", letter: "Y", bg: "bg-pink-500", goal: "Active check-in pending", status: "pending", detail: "Drink 2L Water" }
  ];

  return (
    <section id="social-accountability" className="py-20 bg-white dark:bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Visual Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Heading / Copy */}
          <div className="lg:col-span-6 text-left space-y-6">
            <span className="text-[11px] font-extrabold tracking-widest text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-3 py-1.5 rounded-full uppercase">
              SOCIAL ACCOUNTABILITY
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white leading-[1.1] tracking-tight">
              Commit together. <br className="hidden sm:inline" />
              Succeed together.
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
              GoalPod's core is social accountability. Build circles of 4-6 members (friends, family, or work colleagues). Share goals, track mutual progress, and motivate each other daily.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900/40 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                  <Users className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="text-[15px] font-heading font-extrabold text-slate-900 dark:text-white leading-normal">Pod-Based Accountability</h4>
                  <p className="text-[13px] text-slate-400 leading-normal">Maintain daily check-in habits together with transparent updates.</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/40 flex items-center justify-center text-emerald-600 dark:text-emerald-450 shrink-0">
                  <Target className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="text-[15px] font-heading font-extrabold text-slate-900 dark:text-white leading-normal">Mutual Milestones</h4>
                  <p className="text-[13px] text-slate-400 leading-normal">Earn extra experience points when all Pod members hit their daily streak goals.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Pod Simulation (Ruang Edit style) */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center min-h-[450px]">
            {/* Background Blur Blob */}
            <div className="absolute w-[360px] h-[360px] rounded-full bg-emerald-500/5 dark:bg-emerald-950/20 -z-10 animate-pulse" />

            {/* Simulated Pod Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-full max-w-[420px] bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 p-6 rounded-[2.5rem] shadow-lg shadow-slate-950/5 relative space-y-5"
            >
              {/* Header inside simulated card */}
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-[12px] font-heading font-extrabold text-slate-800 dark:text-white">Active Pod: Code Sprints</span>
                </div>
                <span className="text-[10.5px] font-extrabold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-lg">
                  87% On Track
                </span>
              </div>

              {/* Members listing */}
              <div className="space-y-3">
                {avatars.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl hover:shadow-[0_10px_20px_rgba(0,0,0,0.01)] transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white text-[11px] shrink-0 ${item.bg}`}>
                        {item.letter}
                      </div>
                      <div className="text-left">
                        <span className="text-[13px] font-extrabold text-slate-850 dark:text-slate-350 block leading-tight">{item.name}</span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">{item.detail}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      {item.status === "success" && (
                        <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/30 px-2 py-0.5 rounded-lg">
                          <CheckCircle className="w-3.5 h-3.5" />
                          Done
                        </span>
                      )}
                      {item.status === "streak" && (
                        <span className="flex items-center gap-1 text-[11px] font-bold text-amber-600 bg-amber-50 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/30 px-2 py-0.5 rounded-lg animate-pulse">
                          <Flame className="w-3.5 h-3.5" />
                          12 Days
                        </span>
                      )}
                      {item.status === "pending" && (
                        <span className="text-[11.5px] font-bold text-slate-400 px-2 py-0.5 rounded-lg border border-dashed border-slate-200 dark:border-slate-800">
                          Pending
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Add member prompt */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-850">
                <span className="text-[11.5px] text-slate-400 font-semibold flex items-center gap-1">
                  <UserPlus className="w-4 h-4 text-purple-600" />
                  Invite partners to Pod
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
