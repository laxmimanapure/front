import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, Flame, ChevronRight, Plus, ShieldCheck, Check } from "lucide-react";
import { CreatePodModal, JoinPodModal } from "./Modals";

interface Pod {
  name: string;
  description: string;
  category: string;
  members: number;
  activeGoals: number;
  podStreak: number;
  userProgress: number;
  lastActivity: string;
  isOwner: boolean;
}

interface GoalWorkspaceProps {
  pods: Pod[];
  onAddPod: (pod: Pod) => void;
  onCheckIn: (index: number) => void;
}

export default function GoalWorkspace({ pods, onAddPod, onCheckIn }: GoalWorkspaceProps) {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isJoinOpen, setIsJoinOpen] = useState(false);

  // Motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.04 }
    }
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.97, y: 15 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 350, damping: 25 } }
  } as const;

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D9D2BF] pb-6">
        <div>
          <h2 className="text-2xl font-heading font-extrabold text-[#12251C]">Goal Mode</h2>
          <p className="text-[#12251C]/70 text-[14px] mt-1">
            Your goals are easier when you don't chase them alone.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsJoinOpen(true)}
            className="px-4.5 py-2.5 border border-[#D9D2BF] hover:border-[#1F4A38] text-[#12251C] rounded-xl text-[13px] font-bold transition-all bg-[#FBF8EF] hover:bg-[#EBE5D2] cursor-pointer shadow-xs"
          >
            Join Pod
          </motion.button>
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsCreateOpen(true)}
            className="flex items-center gap-1.5 px-4.5 py-2.5 bg-[#1F4A38] hover:bg-[#2E6A52] hover:shadow-[0_4px_12px_rgba(242,194,48,0.25)] text-[#F4F0E4] rounded-xl text-[13px] font-bold transition-all cursor-pointer shadow-xs"
          >
            <Plus className="w-4 h-4 text-[#F2C230]" />
            Create Pod
          </motion.button>
        </div>
      </div>

      {/* Grid of Pod Cards */}
      {pods.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-dashed border-[#D9D2BF] p-12 text-center rounded-3xl space-y-5 bg-[#FBF8EF] shadow-xs"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#EBE5D2] flex items-center justify-center text-[#1F4A38] mx-auto border border-[#D9D2BF]">
            <Target className="w-6 h-6 animate-pulse" />
          </div>
          <div className="space-y-1.5 max-w-sm mx-auto">
            <h4 className="text-[16px] font-heading font-extrabold text-[#12251C]">Your accountability journey starts here.</h4>
            <p className="text-[#12251C]/70 text-[13px] leading-relaxed">
              Create your first pod or join an existing community to build habits together.
            </p>
          </div>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button 
              onClick={() => setIsCreateOpen(true)}
              className="px-5 py-2.5 bg-[#1F4A38] hover:bg-[#2E6A52] text-[#F4F0E4] rounded-xl text-[12.5px] font-bold transition-all cursor-pointer shadow-xs"
            >
              + Create a Pod
            </button>
            <button 
              onClick={() => setIsJoinOpen(true)}
              className="px-5 py-2.5 border border-[#D9D2BF] text-[#12251C] hover:bg-[#EBE5D2] rounded-xl text-[12.5px] font-bold transition-all cursor-pointer shadow-xs bg-[#FBF8EF]"
            >
              Join a Pod
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {pods.map((pod, index) => (
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -4, boxShadow: "0 14px 24px rgba(31,74,56,0.08)" }}
              className="p-6 rounded-2xl flex flex-col justify-between transition-all duration-350 border border-[#D9D2BF] bg-white shadow-xs hover:border-[#1F4A38]/50"
              key={index}
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <h4 className="text-[17px] font-serif font-bold text-[#12251C]">{pod.name}</h4>
                      {pod.isOwner && (
                        <span className="text-[9px] font-bold uppercase bg-[#EBE5D2] text-[#1F4A38] border border-[#D9D2BF] px-1.5 py-0.5 rounded flex items-center gap-0.5 font-sans">
                          <ShieldCheck className="w-3 h-3 text-[#1F4A38]" />
                          Admin
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#12251C]/70 bg-[#EBE5D2]/60 px-2 py-0.5 rounded border border-[#D9D2BF] font-sans">
                      {pod.category}
                    </span>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-[#EBE5D2] flex items-center justify-center text-[#1F4A38] border border-[#D9D2BF]">
                    <Target className="w-4.5 h-4.5" />
                  </div>
                </div>

                <p className="text-[#12251C]/75 text-[13px] leading-relaxed mb-5 min-h-[38px] font-sans">{pod.description}</p>

                <div className="grid grid-cols-3 gap-2 py-3 bg-[#F4F0E4]/60 border border-[#D9D2BF] rounded-xl text-center mb-5 text-[11px] font-bold text-[#12251C]/70 font-sans">
                  <div>
                    <span className="text-[#12251C] block text-[14px] font-bold">{pod.members}</span>
                    Members
                  </div>
                  <div>
                    <span className="text-[#12251C] block text-[14px] font-bold">{pod.activeGoals}</span>
                    Active Goals
                  </div>
                  <div>
                    <span className="text-[#12251C] block text-[14px] font-bold flex items-center justify-center gap-0.5">
                      <Flame className="w-3.5 h-3.5 text-[#F2C230] fill-current" />
                      {pod.podStreak}d
                    </span>
                    Pod Streak
                  </div>
                </div>

                {/* Animated progress bar width */}
                <div className="space-y-1.5 mb-5 font-sans">
                  <div className="flex justify-between items-center text-[11px] font-bold text-[#12251C]/60 uppercase tracking-wider">
                    <span>Your progress</span>
                    <span className="text-[#1F4A38] font-bold">{pod.userProgress}%</span>
                  </div>
                  <div className="w-full bg-[#EBE5D2] h-2 rounded-full overflow-hidden relative">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${pod.userProgress}%` }}
                      transition={{ type: "spring", stiffness: 120, damping: 18 }}
                      className="bg-[#1F4A38] h-full rounded-full absolute left-0 top-0 bottom-0" 
                    />
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-2.5 pt-4 border-t border-[#D9D2BF] font-sans">
                <motion.button
                  disabled={pod.userProgress >= 100}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onCheckIn(index)}
                  className="flex-1 py-2.5 px-3 border border-[#D9D2BF] hover:border-[#1F4A38] text-[#12251C] hover:bg-[#EBE5D2] rounded-xl text-[12px] font-bold transition-all flex items-center justify-center gap-1 disabled:opacity-50 disabled:pointer-events-none cursor-pointer shadow-xs bg-white"
                >
                  <Check className="w-4 h-4 text-[#1F4A38]" />
                  Check-in
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => alert(`Entering pod: ${pod.name}`)}
                  className="py-2.5 px-3.5 bg-[#1F4A38] hover:bg-[#2E6A52] text-[#F4F0E4] rounded-xl text-[12px] font-bold transition-all flex items-center gap-1 cursor-pointer shadow-xs"
                >
                  Open Pod
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Creation and Joining Modals */}
      <AnimatePresence>
        {isCreateOpen && (
          <CreatePodModal
            onClose={() => setIsCreateOpen(false)}
            onCreate={onAddPod}
          />
        )}
        {isJoinOpen && (
          <JoinPodModal
            onClose={() => setIsJoinOpen(false)}
            onJoin={onAddPod}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
