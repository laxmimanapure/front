import { useState } from "react";
import { motion } from "framer-motion";
import { Target, Folder, Flame, Search, ChevronRight, CheckCircle2, Plus, ArrowRight } from "lucide-react";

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

interface Activity {
  text: string;
  time: string;
}

interface HomeViewProps {
  pods: Pod[];
  projects: Project[];
  onNavigateMode: (mode: "goal" | "project") => void;
  onCreatePod: () => void;
  onJoinPod: () => void;
  onCreateProject: () => void;
  onJoinProject: () => void;
  activities: Activity[];
}

export default function HomeView({
  pods,
  projects,
  onNavigateMode,
  onCreatePod,
  onJoinPod,
  onCreateProject,
  onJoinProject,
  activities,
}: HomeViewProps) {
  const [filter, setFilter] = useState<"all" | "pods" | "projects">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const totalGoalsCompleted = pods.reduce((acc, pod) => acc + Math.floor(pod.userProgress / 10), 0);
  const totalTasksCompleted = projects.reduce((acc, proj) => acc + proj.tasks, 0);

  // Filter lists
  const filteredPods = pods.filter(pod => pod.name.toLowerCase().includes(searchQuery.toLowerCase()));
  const filteredProjects = projects.filter(proj => proj.name.toLowerCase().includes(searchQuery.toLowerCase()));

  // Motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  } as const;

  return (
    <div className="space-y-10 animate-fade-in">
      
      {/* 1. Mode Selection Gate */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        
        {/* Goal Mode Card */}
        <motion.div 
          whileHover={{ y: -4, boxShadow: "0 20px 30px rgba(45,41,76,0.04)" }}
          whileTap={{ scale: 0.99 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="glass-card p-8 rounded-[2.5rem] relative overflow-hidden flex flex-col justify-between group border border-[#F7E6E4] dark:border-slate-850 bg-[#FCF7F2] dark:bg-slate-900/60 shadow-xs cursor-pointer"
          onClick={() => onNavigateMode("goal")}
        >
          {/* Subtle gradient hover background */}
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#F7E6E4] dark:bg-purple-950/40 flex items-center justify-center text-rose-600">
                <Target className="w-6 h-6 animate-float-fast" />
              </div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#2D294C] bg-[#F7E6E4] px-2.5 py-1 border border-[#F7E6E4]/40 rounded-lg font-sans">
                Habits & Pods
              </span>
            </div>
            
            <h3 className="text-xl font-heading font-extrabold text-[#2D294C] dark:text-white">Goal Mode</h3>
            <p className="text-[#6F6875] dark:text-slate-400 text-[13.5px] mt-2.5 leading-relaxed max-w-[340px] font-sans font-medium">
              Stay accountable with your personal goals and social accountability pods.
            </p>

            <div className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-2 py-4 border-t border-[#F7E6E4] dark:border-slate-850 mt-6 text-[11.5px] font-bold text-[#6F6875]">
              <div>
                <span className="text-[#2D294C] dark:text-slate-200 block text-[15px] font-mono">{pods.length} Active Pods</span>
              </div>
              <div>
                <span className="text-[#2D294C] dark:text-slate-200 block text-[15px] font-mono">{totalGoalsCompleted} Completed</span>
              </div>
              <div>
                <span className="text-[#2D294C] dark:text-slate-200 block text-[15px] font-mono flex items-center gap-0.5">
                  <Flame className="w-4 h-4 text-orange-500 fill-current" />
                  8d Streak
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button className="w-full py-3 bg-[#2D294C] hover:bg-[#231F3C] text-white rounded-2xl text-[13.5px] font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer border-0">
              Open Goal Mode
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Project Mode Card */}
        <motion.div 
          whileHover={{ y: -4, boxShadow: "0 20px 30px rgba(45,41,76,0.04)" }}
          whileTap={{ scale: 0.99 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="glass-card p-8 rounded-[2.5rem] relative overflow-hidden flex flex-col justify-between group border border-[#F7E6E4] dark:border-slate-850 bg-[#FCF7F2] dark:bg-slate-900/60 shadow-xs cursor-pointer"
          onClick={() => onNavigateMode("project")}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-cyan-100 dark:bg-cyan-950/40 flex items-center justify-center text-cyan-600">
                <Folder className="w-6 h-6 animate-float-fast" />
              </div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#2D294C] bg-cyan-100 px-2.5 py-1 border border-cyan-205 dark:border-slate-850 rounded-lg font-sans">
                Developer Sprints
              </span>
            </div>

            <h3 className="text-xl font-heading font-extrabold text-[#2D294C] dark:text-white">Project Mode</h3>
            <p className="text-[#6F6875] dark:text-slate-400 text-[13.5px] mt-2.5 leading-relaxed max-w-[340px] font-sans font-medium">
              Build and manage projects with your team while staying accountable.
            </p>

            <div className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-2 py-4 border-t border-[#F7E6E4] dark:border-slate-850 mt-6 text-[11.5px] font-bold text-[#6F6875]">
              <div>
                <span className="text-[#2D294C] dark:text-slate-200 block text-[15px] font-mono">{projects.length} Active Proj</span>
              </div>
              <div>
                <span className="text-[#2D294C] dark:text-slate-200 block text-[15px] font-mono">4 Members</span>
              </div>
              <div>
                <span className="text-[#2D294C] dark:text-slate-200 block text-[15px] font-mono">{totalTasksCompleted} Tasks Done</span>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button className="w-full py-3 bg-[#2D294C] hover:bg-[#231F3C] text-white rounded-2xl text-[13.5px] font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer border-0">
              Open Project Mode
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

      </div>

      {/* 2. Workspace Overview Statistics */}
      <div className="space-y-4">
        <h4 className="text-[14px] font-heading font-extrabold text-slate-900 dark:text-white">Your Activity</h4>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {[
            { label: "Active Pods", val: pods.length },
            { label: "Active Projects", val: projects.length },
            { label: "Goals Completed", val: totalGoalsCompleted },
            { label: "Tasks Completed", val: totalTasksCompleted },
            { label: "Current Streak", val: "8 days" }
          ].map((stat, i) => (
            <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 p-4.5 rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.01)]">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block font-sans">{stat.label}</span>
              <span className="text-[20px] font-extrabold text-slate-900 dark:text-white mt-1.5 block font-mono">{stat.val}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Search and Workspace List */}
      <div className="space-y-5.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl relative z-0">
            {(["all", "pods", "projects"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 text-[12px] font-bold rounded-lg transition-all cursor-pointer uppercase tracking-wider relative ${
                  filter === tab
                    ? "text-purple-600 dark:text-purple-400"
                    : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-350"
                }`}
              >
                {filter === tab && (
                  <motion.div
                    layoutId="activeFilterPill"
                    className="absolute inset-0 bg-white dark:bg-slate-900 rounded-lg shadow-xs -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {tab === "all" ? "All Workspaces" : tab === "pods" ? "Goal Pods" : "Projects"}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search your workspaces..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100/60 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl py-2.5 pl-9 pr-3.5 text-[12.5px] focus:outline-none focus:border-purple-500 dark:text-white focus:bg-white"
            />
          </div>
        </div>

        {/* List render */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="space-y-3.5"
        >
          {filter !== "projects" && filteredPods.map((pod, idx) => (
            <motion.div 
              variants={itemVariants}
              key={`pod-${idx}`} 
              className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 rounded-2xl hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-xs transition-all duration-300"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/40 flex items-center justify-center text-purple-600 shrink-0">
                  <Target className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[13.5px] font-bold text-slate-900 dark:text-white">{pod.name}</span>
                    <span className="text-[9.5px] bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 px-1.5 py-0.5 rounded font-extrabold uppercase font-mono">{pod.category}</span>
                  </div>
                  <span className="text-[11px] text-slate-400 mt-0.5 block truncate max-w-[280px] sm:max-w-md">{pod.description}</span>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigateMode("goal")}
                className="p-2 bg-slate-50 dark:bg-slate-800 hover:bg-purple-600 dark:hover:bg-purple-600 hover:text-white text-slate-500 dark:text-slate-400 rounded-xl transition-all cursor-pointer shadow-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          ))}

          {filter !== "pods" && filteredProjects.map((proj, idx) => (
            <motion.div 
              variants={itemVariants}
              key={`proj-${idx}`} 
              className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 rounded-2xl hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-xs transition-all duration-300"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 flex items-center justify-center text-cyan-600 shrink-0">
                  <Folder className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[13.5px] font-bold text-slate-900 dark:text-white">{proj.name}</span>
                    <span className="text-[9.5px] bg-cyan-50 dark:bg-cyan-950/40 text-cyan-600 dark:text-cyan-400 px-1.5 py-0.5 rounded font-extrabold uppercase font-mono">{proj.type}</span>
                  </div>
                  <span className="text-[11px] text-slate-400 mt-0.5 block truncate max-w-[280px] sm:max-w-md">{proj.description}</span>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigateMode("project")}
                className="p-2 bg-slate-50 dark:bg-slate-800 hover:bg-cyan-600 dark:hover:bg-cyan-600 hover:text-white text-slate-500 dark:text-slate-400 rounded-xl transition-all cursor-pointer shadow-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          ))}

          {((filter === "pods" && filteredPods.length === 0) ||
            (filter === "projects" && filteredProjects.length === 0) ||
            (filter === "all" && filteredPods.length === 0 && filteredProjects.length === 0)) && (
            <div className="py-8 text-center text-slate-400 dark:text-slate-550 text-[13px] border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
              No matching workspaces found.
            </div>
          )}
        </motion.div>
      </div>

      {/* 4. Quick Actions */}
      <div className="space-y-4">
        <h4 className="text-[14px] font-heading font-extrabold text-slate-900 dark:text-white">Quick Actions</h4>
        <div className="flex flex-wrap gap-3">
          {[
            { text: "Create Pod", click: onCreatePod, icon: <Plus className="w-4 h-4" /> },
            { text: "Join Pod", click: onJoinPod },
            { text: "Create Project", click: onCreateProject, icon: <Plus className="w-4 h-4" /> },
            { text: "Join Project", click: onJoinProject }
          ].map((act, i) => (
            <motion.button 
              key={i}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={act.click} 
              className="flex items-center gap-1 px-4.5 py-2.5 bg-slate-100/60 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 hover:border-slate-350 dark:hover:border-slate-700 hover:bg-slate-200/85 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-[12.5px] font-bold transition-all cursor-pointer shadow-xs"
            >
              {act.icon}
              {act.text}
            </motion.button>
          ))}
        </div>
      </div>

      {/* 5. Recent Activity Feed */}
      <div className="space-y-4">
        <h4 className="text-[14px] font-heading font-extrabold text-slate-900 dark:text-white">Recent Activity</h4>
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 p-6 rounded-3xl space-y-4">
          {activities.map((act, index) => (
            <div key={index} className="flex items-start gap-3.5 text-[13px] leading-relaxed border-b border-slate-50 dark:border-slate-900/50 pb-3.5 last:border-0 last:pb-0">
              <CheckCircle2 className="w-4.5 h-4.5 text-purple-500 dark:text-purple-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="text-slate-700 dark:text-slate-300 font-medium">{act.text}</p>
                <span className="text-[11px] text-slate-400 dark:text-slate-500 block font-mono">{act.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
