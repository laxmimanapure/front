import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Folder, Users, Calendar, ChevronRight, Plus, Check, ShieldCheck } from "lucide-react";
import { CreateProjectModal, JoinProjectModal } from "./Modals";

interface Project {
  name: string;
  description: string;
  type: string;
  deadline: string;
  isPrivate: boolean;
  teamSize: number;
  members: number;
  tasks: number;
  progress: number;
  status: string;
  isOwner: boolean;
}

interface ProjectWorkspaceProps {
  projects: Project[];
  onAddProject: (project: Project) => void;
  onCompleteTask: (index: number) => void;
}

export default function ProjectWorkspace({ projects, onAddProject, onCompleteTask }: ProjectWorkspaceProps) {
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
    <div className="space-y-6 animate-fade-in font-sans">
      
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D9D2BF] pb-5">
        <div>
          <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#12251C] tracking-tight">Project Workspaces</h2>
          <p className="text-xs sm:text-sm text-[#12251C]/70 mt-1">
            Collaborative team sprints, feature backlogs, and code delivery pipelines.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsJoinOpen(true)}
            className="px-4 py-2 bg-white hover:bg-[#EBE5D2] border border-[#D9D2BF] text-[#12251C] rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-xs"
          >
            Join Project
          </motion.button>
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsCreateOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#1F4A38] hover:bg-[#16382A] text-[#F4F0E4] rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-xs border-0"
          >
            <Plus className="w-4 h-4 text-[#F4F0E4]" />
            Create Project
          </motion.button>
        </div>
      </div>

      {/* Grid of Project Cards */}
      {projects.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-dashed border-[#D9D2BF] p-12 text-center rounded-2xl space-y-4 bg-white"
        >
          <div className="w-12 h-12 rounded-xl bg-[#1F4A38]/10 text-[#1F4A38] flex items-center justify-center mx-auto">
            <Folder className="w-6 h-6 animate-pulse" />
          </div>
          <div className="space-y-1 max-w-sm mx-auto">
            <h4 className="text-base font-bold text-[#12251C]">Start your project collaboration</h4>
            <p className="text-xs text-[#12251C]/70 leading-relaxed">
              Create your first project or join a team codebase to stay accountable and ship code together.
            </p>
          </div>
          <div className="flex items-center justify-center gap-2.5 pt-2">
            <button 
              onClick={() => setIsCreateOpen(true)}
              className="px-4 py-2 bg-[#1F4A38] hover:bg-[#16382A] text-[#F4F0E4] rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs border-0"
            >
              + Create Project
            </button>
            <button 
              onClick={() => setIsJoinOpen(true)}
              className="px-4 py-2 border border-[#D9D2BF] text-[#12251C] bg-white hover:bg-[#EBE5D2] rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs"
            >
              Join Project
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {projects.map((proj, index) => (
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -3, boxShadow: "0 10px 25px rgba(18,37,28,0.06)" }}
              className="bg-white border border-[#D9D2BF] p-5 sm:p-6 rounded-2xl flex flex-col justify-between transition-all duration-300 shadow-xs hover:border-[#1F4A38]/40"
              key={index}
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-bold text-[#12251C]">{proj.name}</h4>
                      {proj.isOwner && (
                        <span className="text-[10px] font-bold uppercase bg-[#1F4A38]/10 text-[#1F4A38] border border-[#1F4A38]/20 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                          <ShieldCheck className="w-3 h-3" />
                          Owner
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#1F4A38] bg-[#F4F0E4] px-2 py-0.5 rounded border border-[#E5DFCC] inline-block">
                      {proj.type}
                    </span>
                  </div>
                  <div className="w-8 h-8 rounded-xl bg-[#1F4A38]/10 text-[#1F4A38] flex items-center justify-center shrink-0">
                    <Folder className="w-4.5 h-4.5" />
                  </div>
                </div>

                <p className="text-xs text-[#12251C]/70 leading-relaxed mb-4 min-h-[36px]">{proj.description}</p>

                <div className="space-y-2 mb-4 text-xs text-[#12251C]/80">
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1.5 text-[#12251C]/60">
                      <Users className="w-3.5 h-3.5 text-[#1F4A38]" />
                      Team Members:
                    </span>
                    <span className="font-bold text-[#12251C]">{proj.members}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1.5 text-[#12251C]/60">
                      <Check className="w-3.5 h-3.5 text-[#1F4A38]" />
                      Tasks Completed:
                    </span>
                    <span className="font-bold text-[#12251C]">{proj.tasks}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1.5 text-[#12251C]/60">
                      <Calendar className="w-3.5 h-3.5 text-[#1F4A38]" />
                      Deadline:
                    </span>
                    <span className="font-bold text-[#12251C]">{proj.deadline}</span>
                  </div>
                </div>

                {/* Animated progress bar width */}
                <div className="space-y-1.5 mb-4">
                  <div className="flex justify-between items-center text-[11px] font-bold text-[#12251C]/60 uppercase tracking-wider">
                    <span>Sprint progress</span>
                    <span className="text-[#12251C]">{proj.progress}%</span>
                  </div>
                  <div className="w-full bg-[#EBE5D2] h-2 rounded-full overflow-hidden relative">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${proj.progress}%` }}
                      transition={{ type: "spring", stiffness: 120, damping: 18 }}
                      className="bg-[#1F4A38] h-full rounded-full absolute left-0 top-0 bottom-0" 
                    />
                  </div>
                </div>
              </div>

              {/* Status and Actions */}
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#D9D2BF]">
                <span className="flex items-center gap-1.5 text-xs font-bold text-[#2E7D32]">
                  <span className={`w-2 h-2 rounded-full ${
                    proj.status === "Active" ? "bg-[#2E7D32] animate-pulse" : "bg-[#D97706]"
                  }`} />
                  {proj.status}
                </span>

                <div className="flex gap-2">
                  <motion.button
                    disabled={proj.progress >= 100}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onCompleteTask(index)}
                    className="py-1.5 px-3 border border-[#D9D2BF] hover:bg-[#EBE5D2] text-[#12251C] rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer disabled:opacity-40 disabled:pointer-events-none shadow-xs"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Task
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => alert(`Entering project: ${proj.name}`)}
                    className="py-1.5 px-3 bg-[#1F4A38] hover:bg-[#16382A] text-[#F4F0E4] rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shadow-xs border-0"
                  >
                    Open
                    <ChevronRight className="w-3.5 h-3.5 text-[#F4F0E4]" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Creation/Joining Modals */}
      <AnimatePresence>
        {isCreateOpen && (
          <CreateProjectModal
            onClose={() => setIsCreateOpen(false)}
            onCreate={onAddProject}
          />
        )}
        {isJoinOpen && (
          <JoinProjectModal
            onClose={() => setIsJoinOpen(false)}
            onJoin={onAddProject}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
