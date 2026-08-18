import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annually">("monthly");

  const plans = [
    {
      name: "Starter Pod",
      priceMonthly: 0,
      priceAnnually: 0,
      description: "Build personal habits and stay aligned with close friends.",
      features: [
        "Up to 1 active Pod",
        "5 members per Pod",
        "Basic habit tracking",
        "Standard stats summary",
        "Community support"
      ],
      buttonText: "Start Free",
      popular: false,
      glow: ""
    },
    {
      name: "Pro Pod",
      priceMonthly: 15,
      priceAnnually: 12, // Billed annually
      description: "Full AI coaching and sprint planning for power users.",
      features: [
        "Unlimited active Pods",
        "Up to 10 members per Pod",
        "Advanced AI Accountability Coach",
        "AI Milestone Projections",
        "Interactive Sprint Kanban Boards",
        "Priority support"
      ],
      buttonText: "Upgrade to Pro",
      popular: true,
      glow: "relative border-purple-500/80 shadow-[0_20px_50px_rgba(124,58,237,0.08)] bg-white"
    },
    {
      name: "Team Pod",
      priceMonthly: 39,
      priceAnnually: 29, // Billed annually
      description: "Collaborative project delivery and tracking for organizations.",
      features: [
        "Everything in Pro Pod",
        "Unlimited members",
        "Dedicated AI Project Manager",
        "Custom Milestone timelines",
        "Detailed performance indexes",
        "SLA Slack integration",
        "Enterprise-level security"
      ],
      buttonText: "Contact Sales",
      popular: false,
      glow: ""
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-white relative overflow-hidden">
      {/* Light gradient backdrop */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-100/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-100/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[12px] font-bold tracking-widest text-purple-600 uppercase bg-purple-50 px-3.5 py-1.5 rounded-full">
            PRICING
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 mt-4 tracking-tight">
            Predictable plans. Cancel anytime.
          </h2>
          <p className="text-slate-500 text-lg mt-4 leading-relaxed">
            Choose the workspace capability that matches your current momentum. Get started for free today.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <span className={`text-[13.5px] font-semibold transition-colors duration-200 ${
              billingPeriod === "monthly" ? "text-slate-900" : "text-slate-400"
            }`}>
              Billed Monthly
            </span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === "monthly" ? "annually" : "monthly")}
              className="w-12 h-6.5 bg-slate-100 rounded-full p-1 border border-slate-200 relative transition-all duration-300"
            >
              <div className={`w-4.5 h-4.5 bg-purple-600 rounded-full transition-transform duration-300 ${
                billingPeriod === "annually" ? "translate-x-5.5" : "translate-x-0"
              }`} />
            </button>
            <span className={`text-[13.5px] font-semibold transition-colors duration-200 flex items-center gap-1.5 ${
              billingPeriod === "annually" ? "text-slate-900" : "text-slate-400"
            }`}>
              Billed Annually
              <span className="text-[10px] font-extrabold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full uppercase">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, idx) => {
            const price = billingPeriod === "monthly" ? plan.priceMonthly : plan.priceAnnually;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`glass-card p-8 rounded-3xl flex flex-col justify-between relative group ${
                  plan.popular ? plan.glow : "bg-white/60"
                } hover:border-slate-300 hover:shadow-[0_20px_35px_rgba(0,0,0,0.02)] transition-all duration-300`}
              >
                {/* Popular card badge & animated border glow */}
                {plan.popular && (
                  <>
                    {/* Pulsing glow background */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/5 to-cyan-500/5 rounded-3xl -z-10" />
                    
                    {/* Popular indicator */}
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-cyan-500 text-white text-[10.5px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                      <Sparkles className="w-3.5 h-3.5 text-white animate-pulse" />
                      Most Popular
                    </span>
                  </>
                )}

                <div>
                  <h3 className="text-xl font-heading font-extrabold text-slate-900">{plan.name}</h3>
                  <p className="text-slate-500 text-[13px] mt-2 leading-relaxed min-h-[40px]">{plan.description}</p>
                  
                  <div className="flex items-baseline gap-1 my-6">
                    <span className="text-[40px] font-extrabold text-slate-900 tracking-tight font-mono">
                      ${price}
                    </span>
                    <span className="text-slate-400 text-[14px]">/ {billingPeriod === "monthly" ? "mo" : "mo"}</span>
                  </div>

                  <hr className="border-slate-100 mb-6" />

                  {/* Features */}
                  <ul className="space-y-3.5">
                    {plan.features.map((feat, fidx) => (
                      <li key={fidx} className="flex items-start gap-2.5 text-[13.5px] text-slate-600">
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${
                          plan.popular ? "text-purple-600" : "text-slate-400"
                        }`} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <button className={`w-full py-3 rounded-2xl text-[14px] font-bold transition-all duration-300 ${
                    plan.popular
                      ? "bg-slate-900 text-white hover:bg-purple-600 hover:scale-[1.01] shadow-md shadow-slate-900/10 hover:shadow-purple-500/20"
                      : "bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-900 border border-slate-200/50"
                  }`}>
                    {plan.buttonText}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
