import { motion } from "framer-motion";
import { Users, Bot, TrendingUp } from "lucide-react";

export default function WhyGoalPod() {
  const cards = [
    {
      icon: <Users className="w-5 h-5 text-purple-650 dark:text-purple-400" />,
      title: "Social Pod Accountability",
      description: "Build habits inside peer groups. Share check-ins, keep streaks alive, and push each other across the finish line.",
      bg: "bg-purple-50/40 dark:bg-purple-950/20",
      border: "border-purple-100/50 dark:border-purple-900/30",
      iconBg: "bg-purple-100/40 dark:bg-purple-900/40",
      image: "/why_social.jpg"
    },
    {
      icon: <Bot className="w-5 h-5 text-emerald-650 dark:text-emerald-400" />,
      title: "AI Co-pilot & Coach",
      description: "Get personalized guidance. Your coach analyzes check-ins, generates sprint breakdowns, and adjusts schedules on the fly.",
      bg: "bg-emerald-50/40 dark:bg-emerald-950/20",
      border: "border-emerald-100/50 dark:border-emerald-900/30",
      iconBg: "bg-emerald-100/40 dark:bg-emerald-900/40",
      image: "/why_ai.jpg"
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-amber-605 dark:text-amber-400" />,
      title: "Unified Analytics",
      description: "Combine personal habits with team sprints. See how consistency directly affects project delivery in one screen.",
      bg: "bg-amber-50/40 dark:bg-amber-950/20",
      border: "border-amber-100/50 dark:border-amber-900/30",
      iconBg: "bg-amber-100/40 dark:bg-amber-900/40",
      image: "/why_analytics.jpg"
    }
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden bg-slate-50/50">
      {/* Light grid overlay & blur */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70" />
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-[12px] font-bold tracking-widest text-purple-600 uppercase bg-purple-50 px-3.5 py-1.5 rounded-full">
              Why GoalPod
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 mt-4 tracking-tight">
              Habit tracking meets project sprints.
            </h2>
            <p className="text-slate-500 text-lg mt-4 leading-relaxed">
              Standard accountability apps lack tooling. Standard project managers lack soul. 
              GoalPod merges both with AI-driven reinforcement.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`p-6 rounded-[2.4rem] relative flex flex-col justify-between border ${card.bg} ${card.border} hover:shadow-[0_20px_35px_rgba(0,0,0,0.02)] transition-all duration-300 group`}
            >
              <div>
                {/* 3D Image Container */}
                <div className="h-44 w-full overflow-hidden rounded-[1.8rem] mb-6 border border-slate-250/20 dark:border-slate-800/20 bg-white dark:bg-slate-950 relative">
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 filter brightness-[1.01]" 
                  />
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg}`}>
                    {card.icon}
                  </div>
                  <h3 className="text-[17px] font-heading font-extrabold text-slate-900 dark:text-white leading-tight">{card.title}</h3>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-[13.5px] leading-relaxed mb-2">{card.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
