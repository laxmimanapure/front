import { motion } from "framer-motion";
import { 
  Bot, RefreshCw, Sparkles, UserPlus, 
  BellRing, Award, Calendar, Zap, Heart
} from "lucide-react";

export default function PowerfulFeatures() {
  const list = [
    {
      title: "AI Accountability Twin",
      desc: "Your personal AI coach that understands your habits, logs metrics, and stays in sync with your routines.",
      icon: <Bot className="w-5 h-5 text-purple-600" />,
      bg: "bg-purple-50 border-purple-100 dark:bg-purple-950/10 dark:border-purple-900/30"
    },
    {
      title: "Streak Rescue",
      desc: "Get automated reminders and custom recovery options to protect your active check-in streaks before they break.",
      icon: <Heart className="w-5 h-5 text-rose-600" />,
      bg: "bg-rose-50 border-rose-100 dark:bg-rose-950/10 dark:border-rose-900/30"
    },
    {
      title: "Collaborative Sprints",
      desc: "Deconstruct complex projects into team tasks, log peer contributions, and visualize timeline progress in Project Mode.",
      icon: <RefreshCw className="w-5 h-5 text-cyan-600" />,
      bg: "bg-cyan-50 border-cyan-100 dark:bg-cyan-950/10 dark:border-cyan-900/30"
    },
    {
      title: "AI Challenge Generator",
      desc: "Recieve personalized goal-setting challenges automatically built by AI according to your team data.",
      icon: <Sparkles className="w-5 h-5 text-slate-500" />,
      bg: "bg-slate-100 border-slate-200 dark:bg-slate-900/10 dark:border-slate-800/30"
    },
    {
      title: "Leaderboard & XP",
      desc: "Earn experience points for consistency. Climb your Pod ranks, unlock special badges, and flex milestones.",
      icon: <Award className="w-5 h-5 text-indigo-500" />,
      bg: "bg-indigo-50 border-indigo-150 dark:bg-indigo-950/10 dark:border-indigo-900/30"
    },
    {
      title: "Analytics Dashboard",
      desc: "Track long-term productivity indices, view sprint speeds, and identify consistency bottlenecks on one screen.",
      icon: <Zap className="w-5 h-5 text-emerald-600" />,
      bg: "bg-emerald-50 border-emerald-100 dark:bg-emerald-950/10 dark:border-emerald-900/30"
    },
    {
      title: "Smart Notifications",
      desc: "No spam. Receive context-aware prompts right before key time blocks or when your pod needs support.",
      icon: <BellRing className="w-5 h-5 text-slate-500" />,
      bg: "bg-slate-100 border-slate-250 dark:bg-slate-900/10 dark:border-slate-800/30"
    },
    {
      title: "Daily Habit Check-ins",
      desc: "Log daily targets and view check-in stats directly on your dashboard, with clean, interactive progress charts.",
      icon: <Calendar className="w-5 h-5 text-indigo-600" />,
      bg: "bg-indigo-50 border-indigo-100 dark:bg-indigo-950/10 dark:border-indigo-900/30"
    },
    {
      title: "AI Weekly Reflection",
      desc: "Get automated retrospectives analyzing consistency levels and highlighting team performers.",
      icon: <RefreshCw className="w-5 h-5 text-cyan-600" />,
      bg: "bg-cyan-50 border-cyan-100 dark:bg-cyan-950/10 dark:border-cyan-900/30"
    },
    {
      title: "Streak Protection",
      desc: "Secure your goal streak using Streak Rescue tokens earned through consistent daily completions.",
      icon: <UserPlus className="w-5 h-5 text-rose-500" />,
      bg: "bg-rose-50 border-rose-100 dark:bg-rose-950/10 dark:border-rose-900/30"
    }
  ];

  return (
    <section id="features" className="py-20 bg-slate-50/40 dark:bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-60" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-extrabold tracking-widest text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-3 py-1.5 rounded-full uppercase">
            POWERFUL FEATURES
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 dark:text-white mt-4 tracking-tight">
            Everything you need to stay on track
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-[15px] mt-3 leading-relaxed max-w-xl mx-auto">
            AI-powered tools and social features that make consistency effortless and fun.
          </p>
        </div>

        {/* Varied Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((feat, idx) => {
            const isHighlight = idx === 0 || idx === 2; // highlight AI twin and Voice journal as larger cards

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`p-6 rounded-[2rem] border hover:shadow-[0_15px_30px_rgba(0,0,0,0.015)] hover:-translate-y-1 transition-all duration-300 text-left flex flex-col justify-between ${
                  isHighlight 
                    ? "md:col-span-2 lg:col-span-2 bg-gradient-to-br from-purple-50/50 via-white to-purple-50/30 dark:from-purple-950/20 dark:via-slate-900 dark:to-purple-950/10 border-purple-200 dark:border-purple-900" 
                    : feat.bg
                } min-h-[190px]`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 flex items-center justify-center shadow-xs shrink-0">
                      {feat.icon}
                    </div>
                    <h3 className="text-[16px] font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
                      {feat.title}
                    </h3>
                  </div>
                  <p className="text-slate-550 dark:text-slate-450 text-[13px] leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
