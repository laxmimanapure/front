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
    <div className="space-y-8 animate-fade-in">
      
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-6">
        <div>
          <h2 className="text-2xl font-heading font-extrabold text-slate-900 dark:text-white">Project Mode</h2>
          <p className="text-slate-500 dark:text-slate-400 text-[14px] mt-1">
            Turn ideas into projects and projects into progress.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsJoinOpen(true)}
            className="px-4.5 py-2.5 border border-slate-200 dark:border-slate-800 hover:border-slate-350 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-xl text-[13px] font-bold transition-all bg-white dark:bg-slate-900 cursor-pointer shadow-xs"
          >
            Join Project
          </motion.button>
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsCreateOpen(true)}
            className="flex items-center gap-1.5 px-4.5 py-2.5 bg-slate-900 dark:bg-purple-600 hover:bg-purple-600 dark:hover:bg-purple-700 text-white rounded-xl text-[13px] font-bold transition-all cursor-pointer shadow-xs"
          >
            <Plus className="w-4 h-4" />
            Create Project
          </motion.button>
        </div>
      </div>

      {/* Grid of Project Cards */}
      {projects.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-dashed border-slate-200 dark:border-slate-800 p-12 text-center rounded-3xl space-y-5 bg-white/40 dark:bg-slate-900/30 backdrop-blur-md"
        >
          <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950/30 flex items-center justify-center text-purple-600 dark:text-purple-400 mx-auto">
            <Folder className="w-6 h-6 animate-pulse" />
          </div>
          <div className="space-y-1.5 max-w-sm mx-auto">
            <h4 className="text-[16px] font-heading font-extrabold text-slate-900 dark:text-white">Start your project collaboration.</h4>
            <p className="text-slate-400 dark:text-slate-500 text-[13px] leading-relaxed">
              Create your first project or join a team codebase to stay accountable and ship code.
            </p>
          </div>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button 
              onClick={() => setIsCreateOpen(true)}
              className="px-5 py-2.5 bg-slate-900 dark:bg-purple-600 hover:bg-purple-600 text-white rounded-xl text-[12.5px] font-bold transition-all cursor-pointer shadow-xs"
            >
              + Create Project
            </button>
            <button 
              onClick={() => setIsJoinOpen(true)}
              className="px-5 py-2.5 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-[12.5px] font-bold transition-all cursor-pointer shadow-xs"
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((proj, index) => (
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -4, boxShadow: "0 20px 30px rgba(6,182,212,0.04)" }}
              className="glass-card p-6 rounded-3xl flex flex-col justify-between transition-all duration-350 border border-slate-200/60 dark:border-slate-850 bg-white/70 dark:bg-slate-900/60"
              key={index}
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <h4 className="text-[16px] font-heading font-extrabold text-slate-955 dark:text-white">{proj.name}</h4>
                      {proj.isOwner && (
                        <span className="text-[9px] font-extrabold uppercase bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 border border-purple-100/50 dark:border-purple-900 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                          <ShieldCheck className="w-3 h-3" />
                          Owner
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-950 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-850">
                      {proj.type}
                    </span>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/40 flex items-center justify-center text-purple-600 dark:text-purple-450">
                    <Folder className="w-4.5 h-4.5" />
                  </div>
                </div>

                <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed mb-5 min-h-[38px]">{proj.description}</p>

                <div className="space-y-3 mb-5">
                  <div className="flex justify-between items-center text-[12.5px] text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-slate-400" />
                      Team Members:
                    </span>
                    <span className="font-bold text-slate-700 dark:text-slate-350">{proj.members}</span>
                  </div>
                  <div className="flex justify-between items-center text-[12.5px] text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-slate-400" />
                      Tasks Completed:
                    </span>
                    <span className="font-bold text-slate-700 dark:text-slate-350 font-mono">{proj.tasks}</span>
                  </div>
                  <div className="flex justify-between items-center text-[12.5px] text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      Deadline:
                    </span>
                    <span className="font-bold text-slate-700 dark:text-slate-350 font-mono">{proj.deadline}</span>
                  </div>
                </div>

                {/* Animated progress bar width */}
                <div className="space-y-1.5 mb-5">
                  <div className="flex justify-between items-center text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    <span>Sprint progress</span>
                    <span className="text-slate-700 dark:text-slate-300 font-mono">{proj.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-850 h-2 rounded-full overflow-hidden relative">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${proj.progress}%` }}
                      transition={{ type: "spring", stiffness: 120, damping: 18 }}
                      className="bg-gradient-to-r from-purple-650 to-cyan-500 h-full rounded-full absolute left-0 top-0 bottom-0" 
                    />
                  </div>
                </div>
              </div>

              {/* Status and Actions */}
              <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-850">
                <span className="flex items-center gap-1 text-[11.5px] font-extrabold uppercase text-slate-400">
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    proj.status === "Active" ? "bg-emerald-500 animate-pulse" : "bg-amber-400"
                  }`} />
                  {proj.status}
                </span>

                <div className="flex gap-2">
                  <motion.button
                    disabled={proj.progress >= 100}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onCompleteTask(index)}
                    className="py-2 px-3 border border-slate-200 dark:border-slate-800 hover:border-purple-400 dark:hover:border-purple-700 text-slate-700 dark:text-slate-350 hover:text-purple-600 dark:hover:text-purple-450 rounded-xl text-[12px] font-bold transition-all flex items-center gap-1 cursor-pointer disabled:opacity-50 disabled:pointer-events-none shadow-xs"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Task
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => alert(`Entering project: ${proj.name}`)}
                    className="py-2 px-3 bg-slate-900 dark:bg-purple-600 hover:bg-purple-600 dark:hover:bg-purple-700 text-white rounded-xl text-[12px] font-bold transition-all flex items-center gap-1 cursor-pointer shadow-sm"
                  >
                    Open
                    <ChevronRight className="w-3.5 h-3.5" />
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
