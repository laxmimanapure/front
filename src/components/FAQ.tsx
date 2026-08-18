import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "How do Pods work?",
      answer: "Pods are small accountability groups of 4-6 members. You can invite friends, family, or colleagues. Inside a Pod, everyone shares active habits, posts daily proof check-ins, and receives automated encouragement from their AI Coach when streaks are at risk."
    },
    {
      question: "Can I use GoalPod for professional project management?",
      answer: "Yes, GoalPod has a dedicated 'Project Mode' designed specifically for developer and design sprints. It supports Kanban boards, milestones, interactive task breakdowns, timeline visualization, and team performance tracking."
    },
    {
      question: "What does the AI Coach actually do?",
      answer: "The AI coach acts as your personal agent. It parses check-in activities to track progress, helps break down large tasks, prompts you when you miss habit schedules, generates weekly reflection metrics, and adjusts difficulty targets."
    },
    {
      question: "Is GoalPod free to use?",
      answer: "Yes, GoalPod is completely free and open-source. There are no paid plans, limits, or locked features. You can create unlimited pods, goals, and sprint boards freely."
    },
    {
      question: "Where is my data stored?",
      answer: "All your Goal Mode data (including users, pods, and daily check-ins) is stored securely in your MongoDB database instance. Project Mode workspace settings, boards, and standup tasks are stored locally in your browser's localStorage cache."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-slate-50/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-60" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[12px] font-bold tracking-widest text-purple-600 uppercase bg-purple-50 px-3.5 py-1.5 rounded-full">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 mt-4 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 text-lg mt-4 leading-relaxed">
            Need clarification on features, plans, or AI capabilities? We have answers.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div 
                key={index} 
                className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-[1.8rem] overflow-hidden transition-all duration-300 hover:border-slate-350 dark:hover:border-slate-700 shadow-sm"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left transition-colors duration-200 cursor-pointer"
                >
                  <span className="font-heading font-extrabold text-[15.5px] text-slate-900 dark:text-white pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown className={`w-4.5 h-4.5 text-slate-400 dark:text-slate-500 transition-transform duration-300 shrink-0 ${
                    isOpen ? "rotate-180 text-purple-650" : ""
                  }`} />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-0 border-t border-slate-100 dark:border-slate-850/50 text-slate-500 dark:text-slate-400 text-[14px] leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
