import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Marcus Aubry",
      role: "CTO at Linear-style startup",
      avatar: "MA",
      avatarBg: "bg-purple-100 text-purple-600",
      quote: "GoalPod has transformed how our team manages code sprints. The AI Coach automatically breaks down items and keeps us consistent. The Pod system makes productivity feel fun.",
      rating: 5
    },
    {
      name: "Elena Rostova",
      role: "Founder of Vercel Partner",
      avatar: "ER",
      avatarBg: "bg-cyan-100 text-cyan-600",
      quote: "As a founder, I struggled to build good daily habits while scaling a business. Joining a founder Pod on GoalPod fixed that. The social accountability is exactly what was missing.",
      rating: 5
    },
    {
      name: "Jamie Lee",
      role: "Product Lead at Framer Partner",
      avatar: "JL",
      avatarBg: "bg-pink-100 text-pink-600",
      quote: "Our team's project health index has stayed above 90% since moving to GoalPod. The analytics are clear, and the AI coach updates ticket owners when someone falls behind.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-slate-50/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-60" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[12px] font-bold tracking-widest text-purple-600 uppercase bg-purple-50 px-3.5 py-1.5 rounded-full">
            TESTIMONIALS
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 mt-4 tracking-tight">
            Trusted by creators and modern teams.
          </h2>
          <p className="text-slate-500 text-lg mt-4 leading-relaxed">
            See how high-performing individuals and fast-growing teams stay aligned and ship faster on GoalPod.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 p-8 rounded-[2rem] flex flex-col justify-between hover:shadow-[0_20px_35px_rgba(0,0,0,0.015)] transition-all duration-300 shadow-sm"
            >
              <div>
                {/* Stars */}
                <div className="flex gap-1.5 mb-6">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />
                  ))}
                </div>

                <p className="text-slate-650 dark:text-slate-350 text-[14.5px] leading-relaxed italic mb-8">
                  "{rev.quote}"
                </p>
              </div>

              {/* User details */}
              <div className="flex items-center gap-3.5 pt-6 border-t border-slate-100/50 dark:border-slate-850/40">
                <div className={`w-9 h-9 rounded-full font-bold flex items-center justify-center text-[11px] ${rev.avatarBg}`}>
                  {rev.avatar}
                </div>
                <div>
                  <h4 className="text-[14px] font-extrabold text-slate-900 dark:text-white">{rev.name}</h4>
                  <span className="text-[11px] text-slate-400 dark:text-slate-500 font-semibold">{rev.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
