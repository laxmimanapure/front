import { motion } from "framer-motion";

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Form Your Pod",
      description: "Create or join a Pod with people who share similar goals and support each other.",
      image: "/why_social.jpg",
      bg: "bg-[#F9F5FF] border-[#E9D5FF] dark:bg-purple-950/20 dark:border-purple-900/40",
      numColor: "text-purple-600 bg-purple-100/50 dark:bg-purple-950/60"
    },
    {
      num: "02",
      title: "Set Goals & Sprints",
      description: "Define your goals and break them into doable sprints with clear deadlines.",
      image: "/why_clipboard.jpg",
      bg: "bg-[#F0F6FF] border-[#BFDBFE] dark:bg-blue-950/20 dark:border-blue-900/40",
      numColor: "text-blue-600 bg-blue-100/50 dark:bg-blue-950/60"
    },
    {
      num: "03",
      title: "Check-in & Sync",
      description: "Log progress, reflect in your journal, and sync with your Pod regularly.",
      image: "/hero_phone.jpg",
      bg: "bg-[#ECFDF5] border-[#A7F3D0] dark:bg-emerald-950/20 dark:border-emerald-900/40",
      numColor: "text-emerald-650 bg-emerald-100/50 dark:bg-emerald-950/60"
    },
    {
      num: "04",
      title: "Hit Targets & Grow",
      description: "Celebrate wins, maintain streaks, earn XP, and level up together.",
      image: "/why_trophy.jpg",
      bg: "bg-[#FFF7ED] border-[#FFEDD5] dark:bg-amber-950/20 dark:border-amber-900/40",
      numColor: "text-amber-600 bg-amber-100/50 dark:bg-amber-950/60"
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white dark:bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-extrabold tracking-widest text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-3 py-1.5 rounded-full uppercase">
            HOW IT WORKS
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 dark:text-white mt-4 tracking-tight">
            Four simple steps to peak alignment.
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-[15px] mt-3 leading-relaxed max-w-xl mx-auto">
            Build momentum, stay accountable, and achieve your goals with your Pod and AI Coach.
          </p>
        </div>

        {/* Steps Grid - Compact 4-column layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`p-5 rounded-[2rem] border flex flex-col justify-between hover:shadow-[0_15px_30px_rgba(0,0,0,0.015)] hover:-translate-y-1 transition-all duration-300 min-h-[360px] text-left group ${step.bg}`}
            >
              <div className="space-y-4">
                {/* Step badge */}
                <span className={`inline-flex items-center justify-center w-8 h-8 rounded-xl font-mono text-[13px] font-extrabold shrink-0 ${step.numColor}`}>
                  {step.num}
                </span>

                <div className="space-y-2">
                  <h3 className="text-[16.5px] font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Step illustration */}
              <div className="h-36 w-full overflow-hidden rounded-2xl border border-slate-200/30 dark:border-slate-800 bg-white dark:bg-slate-950 mt-5 relative shrink-0">
                <img 
                  src={step.image} 
                  alt={step.title} 
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500 filter brightness-[1.01]" 
                />
              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
