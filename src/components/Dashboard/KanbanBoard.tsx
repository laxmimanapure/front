import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { useGoalPod } from "../../context/GoalPodContext";
import type { Task } from "../../context/GoalPodContext";
import { Plus, CheckSquare, MessageSquare, Calendar, X } from "lucide-react";

export default function KanbanBoard() {
  const {
    activeProject,
    updateTaskStatus,
    updateTaskChecklist,
    addChecklistSubtask,
    addTaskComment,
    addTaskToProject,
    user
  } = useGoalPod();

  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [commentText, setCommentText] = useState("");

  // Escape key listener to close details modal & body scroll lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedTask(null);
      }
    };
    if (selectedTask) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedTask]);

  // New task form states
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newCategory, setNewCategory] = useState("Frontend");
  const [newPriority, setNewPriority] = useState<Task["priority"]>("Medium");
  const [newHours, setNewHours] = useState(8);
  const [newAssignee, setNewAssignee] = useState("Laxmi");
  const [newDeadline, setNewDeadline] = useState(new Date().toISOString().split("T")[0]);

  if (!activeProject) return null;

  const columns: { status: Task["status"]; color: string; bg: string }[] = [
    { status: "Backlog", color: "text-slate-500 border-slate-200", bg: "bg-slate-50/50" },
    { status: "To Do", color: "text-indigo-500 border-indigo-150", bg: "bg-indigo-50/10" },
    { status: "In Progress", color: "text-cyan-500 border-cyan-150", bg: "bg-cyan-50/10" },
    { status: "Review", color: "text-purple-500 border-purple-150", bg: "bg-purple-50/10" },
    { status: "Testing", color: "text-rose-500 border-rose-150", bg: "bg-rose-50/10" },
    { status: "Done", color: "text-emerald-500 border-emerald-150", bg: "bg-emerald-50/10" }
  ];

  const getPriorityColor = (priority: Task["priority"]) => {
    switch (priority) {
      case "Critical": return "bg-rose-50 text-rose-600 border border-rose-100";
      case "High": return "bg-orange-50 text-orange-600 border border-orange-100";
      case "Medium": return "bg-cyan-50 text-cyan-600 border border-cyan-100";
      case "Low": return "bg-slate-550/10 text-slate-500 border border-slate-200/50";
    }
  };

  const getCategoryColor = (category: string) => {
    const categories: Record<string, string> = {
      Frontend: "bg-purple-50 text-purple-600",
      Backend: "bg-indigo-50 text-indigo-600",
      Authentication: "bg-pink-50 text-pink-600",
      Database: "bg-amber-50 text-amber-600",
      Testing: "bg-rose-50 text-rose-600",
      Deployment: "bg-cyan-50 text-cyan-600",
      Documentation: "bg-slate-100 text-slate-600",
      Presentation: "bg-emerald-50 text-emerald-600"
    };
    return categories[category] || "bg-slate-50 text-slate-500";
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !selectedTask) return;
    addTaskComment(activeProject.id, selectedTask.id, commentText);
    
    // Refresh modal UI state
    const current = activeProject.tasks.find((t) => t.id === selectedTask.id);
    if (current) {
      setSelectedTask({
        ...current,
        comments: [...(current.comments || []), { user: user?.name || "User", text: commentText, date: "Just now" }]
      });
    }
    setCommentText("");
  };

  const handleCreateTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const task: Task = {
      id: `task-${Date.now()}`,
      projectId: activeProject.id,
      title: newTitle,
      description: newDesc,
      category: newCategory,
      status: "Backlog",
      priority: newPriority,
      assignedTo: newAssignee,
      deadline: newDeadline,
      progress: 0,
      estimatedHours: newHours,
      dependencies: [],
      xpReward: newHours * 5,
      acceptanceCriteria: [],
      checklist: [{ item: "Draft implementation design", completed: false }, { item: "Write tests", completed: false }],
      comments: [],
      lastActivity: "Just Created"
    };

    addTaskToProject(activeProject.id, task);
    
    // Reset Form
    setNewTitle("");
    setNewDesc("");
    setNewCategory("Frontend");
    setNewPriority("Medium");
    setNewHours(8);
    setNewAssignee("Laxmi");
    setIsAddTaskOpen(false);
  };

  return (
    <div className="space-y-6 w-full max-w-full min-w-0">
      
      {/* Top Header Row */}
      <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <h3 className="text-[17px] font-heading font-extrabold text-slate-900 dark:text-white">Kanban Workspace</h3>
          <p className="text-[12.5px] text-slate-450 mt-0.5 font-medium">Sprint backlog tasks and pipeline status tracker.</p>
        </div>

        <button
          onClick={() => setIsAddTaskOpen(true)}
          className="flex items-center gap-1 px-4 py-2.5 bg-slate-900 dark:bg-cyan-600 hover:bg-cyan-600 text-white rounded-xl text-[12.5px] font-bold cursor-pointer transition-all shadow-xs"
        >
          <Plus className="w-4 h-4" /> Add Task
        </button>
      </div>

      {/* Columns Container Grid */}
      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar min-h-[500px] items-start w-full max-w-full">
        {columns.map((col) => {
          const colTasks = activeProject.tasks.filter((t) => t.status === col.status);
          return (
            <div 
              key={col.status}
              className={`w-72 shrink-0 border border-slate-200/50 dark:border-slate-850 p-4 rounded-3xl space-y-4 ${col.bg}`}
            >
              {/* Column Header */}
              <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800/50">
                <span className={`text-[12.5px] font-extrabold uppercase tracking-wide ${col.color}`}>
                  {col.status}
                </span>
                <span className="text-[11px] font-bold text-slate-400 bg-slate-100 dark:bg-slate-950 px-2 py-0.5 rounded font-mono">
                  {colTasks.length}
                </span>
              </div>

              {/* Task list inside column */}
              <div className="space-y-3">
                {colTasks.map((task) => (
                  <motion.div
                    key={task.id}
                    layoutId={task.id}
                    onClick={() => setSelectedTask(task)}
                    whileHover={{ y: -3, boxShadow: "0 10px 20px rgba(0,0,0,0.02)" }}
                    className="p-4 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 rounded-2xl cursor-pointer hover:border-slate-350 dark:hover:border-slate-750 transition-all space-y-3"
                  >
                    {/* Priority & Category Badges */}
                    <div className="flex justify-between items-center">
                      <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                      <span className={`text-[9.5px] font-extrabold px-1.5 py-0.5 rounded ${getCategoryColor(task.category)}`}>
                        {task.category}
                      </span>
                    </div>

                    <h4 className="text-[13px] font-heading font-extrabold text-slate-900 dark:text-white leading-normal">
                      {task.title}
                    </h4>

                    {/* Progress fraction indicators */}
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 font-mono">
                      <span className="flex items-center gap-1">
                        <CheckSquare className="w-3.5 h-3.5 text-slate-350" />
                        {task.checklist.filter((c) => c.completed).length}/{task.checklist.length}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageSquare className="w-3.5 h-3.5 text-slate-350" />
                        {task.comments.length}
                      </span>
                    </div>

                    {/* Footer - Assignee & Date */}
                    <div className="flex justify-between items-center pt-2.5 border-t border-slate-50 dark:border-slate-850/50 text-[11px] font-bold text-slate-450">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        {task.deadline}
                      </span>
                      <div className="w-6 h-6 rounded-full bg-cyan-50 dark:bg-cyan-950 text-cyan-600 flex items-center justify-center text-[9.5px] font-bold border border-cyan-100">
                        {task.assignedTo ? task.assignedTo[0].toUpperCase() : "U"}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {createPortal(
        <AnimatePresence>
          {selectedTask && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/10 dark:bg-slate-950/25"
              onClick={() => setSelectedTask(null)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 flex flex-col max-h-[85vh] relative z-[9999] shadow-2xl overflow-hidden animate-fade-in"
            >
              <div className="flex flex-col h-full overflow-y-auto no-scrollbar pr-1">
                
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-850">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono">Task Details</span>
                  <button onClick={() => setSelectedTask(null)} className="p-1 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg cursor-pointer">
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                </div>

                <div className="py-6 space-y-6 flex-1 text-left">
                  {/* Title & Description with check square icon */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 text-cyan-600 flex items-center justify-center shrink-0">
                      <CheckSquare className="w-6 h-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[18px] font-heading font-extrabold text-slate-900 dark:text-white leading-normal">
                        {selectedTask.title}
                      </h3>
                      <p className="text-slate-505 dark:text-slate-400 text-[13px] leading-relaxed mt-2">
                        {selectedTask.description || "No description provided."}
                      </p>
                    </div>
                  </div>

                  {/* Task Settings Grid (2 columns on mobile, 4 columns on desktop/tablet) */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-[12.5px] border-t border-b border-slate-50 dark:border-slate-850 py-4 font-medium text-slate-500">
                    <div>
                      <span className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold mb-1">Assignee</span>
                      <span className="text-slate-805 dark:text-slate-200 font-bold">{selectedTask.assignedTo || "Unassigned"}</span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold mb-1">Deadline</span>
                      <span className="text-slate-800 dark:text-slate-200 font-bold font-mono">{selectedTask.deadline || "No deadline"}</span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold mb-1">Category</span>
                      <span className="text-slate-800 dark:text-slate-200 font-bold">{selectedTask.category || "General"}</span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold mb-1">XP Reward</span>
                      <span className="text-emerald-600 font-bold font-mono">+{selectedTask.xpReward || 20} XP</span>
                    </div>
                  </div>

                  {/* Priority & Status picker */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold mb-2">Priority</span>
                      <div className="flex items-center gap-2">
                        <span className={`w-3.5 h-3.5 rounded-full ${
                          selectedTask.priority === "Critical" || selectedTask.priority === "High" ? "bg-amber-500" : "bg-cyan-500"
                        }`} />
                        <span className="text-slate-800 dark:text-slate-200 font-bold text-[13px]">{selectedTask.priority || "Medium"}</span>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold mb-2">Update Status</label>
                      <select
                        value={selectedTask.status}
                        onChange={(e) => {
                          const newStat = e.target.value as Task["status"];
                          updateTaskStatus(activeProject.id, selectedTask.id, newStat);
                          setSelectedTask({ ...selectedTask, status: newStat });
                        }}
                        className="w-full bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 text-[13px] font-bold dark:text-white"
                      >
                        {columns.map((col) => (
                          <option key={col.status} value={col.status}>{col.status}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Checklist Subtasks */}
                  <div className="space-y-3">
                    <span className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold">Subtasks Checklist</span>
                    <div className="space-y-2">
                      {(selectedTask.checklist || []).map((chk, index) => (
                        <label 
                          key={index} 
                          className="flex items-center gap-2.5 text-[12.5px] cursor-pointer text-slate-655 dark:text-slate-350"
                        >
                          <input
                            type="checkbox"
                            checked={chk.completed}
                            onChange={(e) => {
                              const checked = e.target.checked;
                              updateTaskChecklist(activeProject.id, selectedTask.id, index, checked);
                              const updatedCheck = (selectedTask.checklist || []).map((c, i) =>
                                i === index ? { ...c, completed: checked } : c
                              );
                              setSelectedTask({ ...selectedTask, checklist: updatedCheck });
                            }}
                            className="rounded border-slate-200 text-cyan-600 focus:ring-cyan-500 w-4.5 h-4.5 cursor-pointer"
                          />
                          <span className={chk.completed ? "line-through text-slate-400 font-medium" : "font-medium"}>
                            {chk.item}
                          </span>
                        </label>
                      ))}
                    </div>

                    {/* Add Checklist subtask form */}
                    <form onSubmit={async (e) => {
                      e.preventDefault();
                      const form = e.currentTarget;
                      const input = form.elements.namedItem("subtaskText") as HTMLInputElement;
                      const val = input.value.trim();
                      if (!val) return;
                      // Call backend API directly via destructured action
                      await addChecklistSubtask(activeProject.id, selectedTask.id, val);
                      // Update modal state local checklist array instantly
                      setSelectedTask({
                        ...selectedTask,
                        checklist: [...(selectedTask.checklist || []), { item: val, completed: false }]
                      });
                      input.value = "";
                    }} className="flex gap-2 pt-1 max-w-md">
                      <input
                        type="text"
                        name="subtaskText"
                        placeholder="+ Add a subtask"
                        className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2 text-[12.5px] focus:outline-none focus:border-cyan-500 dark:text-white"
                      />
                      <button type="submit" className="px-4 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-[12.5px] font-bold cursor-pointer border-0">
                        Add
                      </button>
                    </form>
                  </div>

                  {/* Comments Box */}
                  <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-850/50">
                    <span className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold">Comments ({(selectedTask.comments || []).length})</span>
                    
                    {/* Add Comment */}
                    <form onSubmit={handleAddComment} className="flex gap-2 items-center">
                      <div className="w-8 h-8 rounded-full bg-cyan-100 text-cyan-700 flex items-center justify-center font-bold text-[11px] shrink-0">
                        {(user?.name || "User")[0]}
                      </div>
                      <input
                        type="text"
                        placeholder="Add a comment..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 rounded-xl px-3.5 py-2 text-[12.5px] focus:outline-none focus:border-cyan-500 dark:text-white"
                      />
                      <button type="submit" className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-[12.5px] font-bold cursor-pointer shrink-0 border-0 flex items-center justify-center">
                        Send
                      </button>
                    </form>

                    {/* Comments list feed */}
                    <div className="space-y-3 max-h-48 overflow-y-auto no-scrollbar pr-1">
                      {(selectedTask.comments || []).map((c, i) => (
                        <div key={i} className="flex gap-2.5 text-[12px] bg-slate-50/50 dark:bg-slate-950/20 p-2.5 rounded-xl border border-slate-100 dark:border-slate-850">
                          <div className="w-6 h-6 rounded-full bg-cyan-100 text-cyan-700 flex items-center justify-center font-bold text-[10px] shrink-0">
                            {c.user ? c.user[0] : "U"}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 font-bold text-slate-400 text-[10.5px]">
                              <span>{c.user || "User"}</span>
                              <span>·</span>
                              <span className="font-normal font-mono text-[9.5px]">{c.date || "Just now"}</span>
                            </div>
                            <p className="text-slate-650 dark:text-slate-350 leading-relaxed font-medium mt-0.5">{c.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Footer with Created/Updated info */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-850/50 text-[10.5px] text-slate-400 flex justify-between">
                  <span>Created: {selectedTask.createdAt ? new Date(selectedTask.createdAt).toLocaleString() : "Recently"}</span>
                  <span>Last updated: {selectedTask.updatedAt ? new Date(selectedTask.updatedAt).toLocaleString() : "Recently"}</span>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>,
      document.body
    )}

      {/* Add Task Modal */}
      <AnimatePresence>
        {isAddTaskOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/30 dark:bg-slate-950/50 backdrop-blur-xs" 
              onClick={() => setIsAddTaskOpen(false)} 
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-md shadow-xl relative z-10 p-6 space-y-4"
            >
              <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-850">
                <h4 className="text-[15px] font-heading font-extrabold text-slate-900 dark:text-white">Create Project Task</h4>
                <button onClick={() => setIsAddTaskOpen(false)} className="p-1 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-slate-400">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateTaskSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] text-slate-450 uppercase tracking-wider font-bold mb-1.5">Task Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Wireframe Settings view"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full bg-slate-550/5 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-[13px] focus:outline-none focus:border-cyan-500 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-slate-450 uppercase tracking-wider font-bold mb-1.5">Description</label>
                  <textarea
                    placeholder="Task details and expectations..."
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    rows={3}
                    className="w-full bg-slate-550/5 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-[13px] focus:outline-none focus:border-cyan-500 dark:text-white resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] text-slate-450 uppercase tracking-wider font-bold mb-1.5">Category</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full bg-slate-550/5 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-[13px] dark:text-white"
                    >
                      {["Frontend", "Backend", "Authentication", "Database", "Testing", "Deployment", "Documentation", "Presentation"].map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-450 uppercase tracking-wider font-bold mb-1.5">Priority</label>
                    <select
                      value={newPriority}
                      onChange={(e) => setNewPriority(e.target.value as Task["priority"])}
                      className="w-full bg-slate-550/5 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-[13px] dark:text-white"
                    >
                      {["Low", "Medium", "High", "Critical"].map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] text-slate-450 uppercase tracking-wider font-bold mb-1.5">Assignee</label>
                    <select
                      value={newAssignee}
                      onChange={(e) => setNewAssignee(e.target.value)}
                      className="w-full bg-slate-550/5 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-[13px] dark:text-white"
                    >
                      {activeProject.members.map((name) => (
                        <option key={name} value={name}>{name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-450 uppercase tracking-wider font-bold mb-1.5">Deadline</label>
                    <input
                      type="date"
                      required
                      value={newDeadline}
                      onChange={(e) => setNewDeadline(e.target.value)}
                      className="w-full bg-slate-550/5 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-[13px] dark:text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-[13px] font-bold cursor-pointer"
                >
                  Create Task
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
