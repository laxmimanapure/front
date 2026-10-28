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

  const columns: { status: Task["status"]; topAccent: string; label: string }[] = [
    { status: "Backlog", topAccent: "bg-[#78716C]", label: "Backlog" },
    { status: "To Do", topAccent: "bg-[#1F4A38]", label: "To Do" },
    { status: "In Progress", topAccent: "bg-[#F2C230]", label: "In Progress" },
    { status: "Review", topAccent: "bg-[#5F8F6B]", label: "Review" },
    { status: "Testing", topAccent: "bg-[#D97706]", label: "Testing" },
    { status: "Done", topAccent: "bg-[#2E7D32]", label: "Done" }
  ];

  const getPriorityColor = (priority: Task["priority"]) => {
    switch (priority) {
      case "Critical":
        return "bg-[#FEE2E2] text-[#B91C1C] border border-[#FCA5A5] font-extrabold ring-1 ring-[#DC2626]/20";
      case "High":
        return "bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A] font-bold";
      case "Medium":
        return "bg-[#E8F5E9] text-[#2E7D32] border border-[#C8E6C9] font-bold";
      case "Low":
        return "bg-[#F1F5F9] text-[#475569] border border-[#CBD5E1] font-semibold";
      default:
        return "bg-[#F1F5F9] text-[#475569] border border-[#CBD5E1]";
    }
  };

  const getCategoryColor = (_category: string) => {
    return "bg-[#F4F0E4] text-[#1F4A38] border border-[#E5DFCC] font-semibold";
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
    <div className="space-y-5 w-full max-w-full min-w-0 font-sans">
      
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D9D2BF] pb-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#12251C] tracking-tight">Kanban Workspace</h2>
          <p className="text-xs sm:text-sm text-[#12251C]/70 mt-0.5">
            Sprint backlog tasks, stage transitions, and pipeline status tracker.
          </p>
        </div>

        <button
          onClick={() => setIsAddTaskOpen(true)}
          className="flex items-center justify-center gap-1.5 px-4 py-2 bg-[#1F4A38] hover:bg-[#16382A] text-[#F4F0E4] rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-all shadow-xs border-0 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-[#F4F0E4]" /> Add Task
        </button>
      </div>

      {/* Columns Container Grid with horizontal scroll scoped inside */}
      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar min-h-[520px] items-start w-full max-w-full">
        {columns.map((col) => {
          const colTasks = activeProject.tasks.filter((t) => t.status === col.status);
          return (
            <div 
              key={col.status}
              className="w-72 shrink-0 bg-[#EAE5D5] border border-[#D9D2BF] rounded-2xl overflow-hidden shadow-xs flex flex-col"
            >
              {/* Column Top Accent Line */}
              <div className={`h-1 w-full ${col.topAccent}`} />

              <div className="p-3.5 space-y-3">
                {/* Column Header */}
                <div className="flex justify-between items-center pb-2 border-b border-[#D9D2BF]/60">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#12251C]">
                    {col.label}
                  </span>
                  <span className="text-xs font-bold text-[#12251C] bg-white border border-[#D9D2BF] px-2 py-0.5 rounded-full">
                    {colTasks.length}
                  </span>
                </div>

                {/* Task list inside column */}
                <div className="space-y-2.5 min-h-[120px]">
                  {colTasks.length === 0 ? (
                    <div className="py-8 px-3 text-center border border-dashed border-[#D9D2BF] rounded-xl bg-white/40 text-[#12251C]/50 text-xs">
                      No tasks in this stage
                    </div>
                  ) : (
                    colTasks.map((task) => (
                      <motion.div
                        key={task.id}
                        layoutId={task.id}
                        onClick={() => setSelectedTask(task)}
                        whileHover={{ y: -2, boxShadow: "0 6px 16px rgba(18,37,28,0.06)" }}
                        className="p-3.5 bg-white border border-[#D9D2BF] rounded-xl cursor-pointer hover:border-[#1F4A38]/50 transition-all space-y-2.5 text-left shadow-xs"
                      >
                        {/* Priority & Category Badges */}
                        <div className="flex justify-between items-center gap-1.5 flex-wrap">
                          <span className={`text-[10px] px-2 py-0.5 rounded ${getPriorityColor(task.priority)}`}>
                            {task.priority}
                          </span>
                          <span className={`text-[10px] px-2 py-0.5 rounded ${getCategoryColor(task.category)}`}>
                            {task.category}
                          </span>
                        </div>

                        <h4 className="text-xs sm:text-sm font-bold text-[#12251C] leading-snug line-clamp-2">
                          {task.title}
                        </h4>

                        {/* Progress fraction indicators */}
                        <div className="flex items-center justify-between text-xs text-[#12251C]/60">
                          <span className="flex items-center gap-1">
                            <CheckSquare className="w-3.5 h-3.5 text-[#1F4A38]" />
                            {task.checklist.filter((c) => c.completed).length}/{task.checklist.length}
                          </span>
                          {task.xpReward && (
                            <span className="text-[10px] font-bold text-[#1F4A38] bg-[#1F4A38]/10 px-1.5 py-0.5 rounded">
                              +{task.xpReward} XP
                            </span>
                          )}
                          {task.comments.length > 0 && (
                            <span className="flex items-center gap-1">
                              <MessageSquare className="w-3.5 h-3.5 text-[#12251C]/50" />
                              {task.comments.length}
                            </span>
                          )}
                        </div>

                        {/* Footer - Assignee & Date */}
                        <div className="flex justify-between items-center pt-2 border-t border-[#D9D2BF]/60 text-xs text-[#12251C]/70">
                          <span className="flex items-center gap-1.5 text-[11px]">
                            <Calendar className="w-3.5 h-3.5 text-[#12251C]/50" />
                            {task.deadline || "No deadline"}
                          </span>
                          <div className="w-6 h-6 rounded-full bg-[#1F4A38] text-[#F4F0E4] flex items-center justify-center text-[10px] font-bold">
                            {task.assignedTo ? task.assignedTo[0].toUpperCase() : "U"}
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Task Details Centered Modal */}
      {createPortal(
        <AnimatePresence>
          {selectedTask && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 font-sans">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-[#12251C]/40 backdrop-blur-xs"
                onClick={() => setSelectedTask(null)}
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="w-full max-w-2xl bg-white border border-[#D9D2BF] rounded-2xl p-6 flex flex-col max-h-[85vh] relative z-[9999] shadow-2xl overflow-hidden"
              >
                <div className="flex flex-col h-full overflow-y-auto no-scrollbar pr-1">
                  
                  {/* Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-[#D9D2BF]">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1F4A38]">Task Details</span>
                    <button onClick={() => setSelectedTask(null)} className="p-1 hover:bg-[#EBE5D2] rounded-lg cursor-pointer text-[#12251C]/60">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="py-5 space-y-5 flex-1 text-left">
                    {/* Title & Description with icon */}
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#1F4A38]/10 text-[#1F4A38] flex items-center justify-center shrink-0">
                        <CheckSquare className="w-5 h-5 text-[#1F4A38]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-serif font-extrabold text-xl text-[#12251C] leading-snug">
                          {selectedTask.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#12251C]/70 leading-relaxed mt-1.5">
                          {selectedTask.description || "No description provided."}
                        </p>
                      </div>
                    </div>

                    {/* Task Settings Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs border-t border-b border-[#D9D2BF] py-3.5 text-[#12251C]">
                      <div>
                        <span className="block text-[10px] text-[#12251C]/60 uppercase tracking-wider font-bold mb-1">Assignee</span>
                        <span className="font-bold text-[#12251C]">{selectedTask.assignedTo || "Unassigned"}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-[#12251C]/60 uppercase tracking-wider font-bold mb-1">Deadline</span>
                        <span className="font-bold text-[#12251C]">{selectedTask.deadline || "No deadline"}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-[#12251C]/60 uppercase tracking-wider font-bold mb-1">Category</span>
                        <span className="font-bold text-[#12251C]">{selectedTask.category || "General"}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-[#12251C]/60 uppercase tracking-wider font-bold mb-1">XP Reward</span>
                        <span className="text-[#1F4A38] font-bold">+{selectedTask.xpReward || 20} XP</span>
                      </div>
                    </div>

                    {/* Priority & Status picker */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <span className="block text-[10px] text-[#12251C]/60 uppercase tracking-wider font-bold mb-1.5">Priority</span>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-xs ${getPriorityColor(selectedTask.priority)}`}>
                            {selectedTask.priority || "Medium"}
                          </span>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] text-[#12251C]/60 uppercase tracking-wider font-bold mb-1.5">Update Status</label>
                        <select
                          value={selectedTask.status}
                          onChange={(e) => {
                            const newStat = e.target.value as Task["status"];
                            updateTaskStatus(activeProject.id, selectedTask.id, newStat);
                            setSelectedTask({ ...selectedTask, status: newStat });
                          }}
                          className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-xs font-bold text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]"
                        >
                          {columns.map((col) => (
                            <option key={col.status} value={col.status}>{col.label}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Checklist Subtasks */}
                    <div className="space-y-2.5">
                      <span className="block text-[10px] text-[#12251C]/60 uppercase tracking-wider font-bold">Subtasks Checklist</span>
                      <div className="space-y-1.5">
                        {(selectedTask.checklist || []).map((chk, index) => (
                          <label 
                            key={index} 
                            className="flex items-center gap-2.5 text-xs cursor-pointer text-[#12251C] p-1.5 hover:bg-[#FBF9F3] rounded-lg transition-colors"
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
                              className="rounded border-[#D9D2BF] text-[#1F4A38] focus:ring-[#F2C230] w-4 h-4 cursor-pointer"
                            />
                            <span className={chk.completed ? "line-through text-[#12251C]/40 font-medium" : "font-medium"}>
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
                        await addChecklistSubtask(activeProject.id, selectedTask.id, val);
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
                          className="flex-1 bg-white border border-[#D9D2BF] rounded-xl px-3 py-1.5 text-xs text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]"
                        />
                        <button type="submit" className="px-3.5 py-1.5 bg-[#1F4A38] hover:bg-[#16382A] text-[#F4F0E4] rounded-xl text-xs font-bold cursor-pointer border-0">
                          Add
                        </button>
                      </form>
                    </div>

                    {/* Comments Box */}
                    <div className="space-y-3 pt-3 border-t border-[#D9D2BF]">
                      <span className="block text-[10px] text-[#12251C]/60 uppercase tracking-wider font-bold">Comments ({(selectedTask.comments || []).length})</span>
                      
                      {/* Add Comment */}
                      <form onSubmit={handleAddComment} className="flex gap-2 items-center">
                        <div className="w-7 h-7 rounded-full bg-[#1F4A38] text-[#F4F0E4] flex items-center justify-center font-bold text-[10px] shrink-0">
                          {(user?.name || "User")[0]}
                        </div>
                        <input
                          type="text"
                          placeholder="Add a comment..."
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                          className="flex-1 bg-white border border-[#D9D2BF] rounded-xl px-3 py-1.5 text-xs text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]"
                        />
                        <button type="submit" className="px-3.5 py-1.5 bg-[#1F4A38] hover:bg-[#16382A] text-[#F4F0E4] rounded-xl text-xs font-bold cursor-pointer shrink-0 border-0">
                          Send
                        </button>
                      </form>

                      {/* Comments list feed */}
                      <div className="space-y-2 max-h-40 overflow-y-auto no-scrollbar pr-1">
                        {(selectedTask.comments || []).map((c, i) => (
                          <div key={i} className="flex gap-2 text-xs bg-[#FBF9F3] p-2.5 rounded-xl border border-[#D9D2BF]">
                            <div className="w-6 h-6 rounded-full bg-[#1F4A38] text-[#F4F0E4] flex items-center justify-center font-bold text-[10px] shrink-0">
                              {c.user ? c.user[0] : "U"}
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5 font-bold text-[#12251C]/60 text-[10px]">
                                <span>{c.user || "User"}</span>
                                <span>·</span>
                                <span className="font-normal">{c.date || "Just now"}</span>
                              </div>
                              <p className="text-[#12251C] leading-relaxed font-medium mt-0.5">{c.text}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Footer with Created/Updated info */}
                  <div className="pt-3 border-t border-[#D9D2BF] text-[10px] text-[#12251C]/60 flex justify-between">
                    <span>Activity: {selectedTask.lastActivity || "Created recently"}</span>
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
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#12251C]/40 backdrop-blur-xs" 
              onClick={() => setIsAddTaskOpen(false)} 
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="bg-white border border-[#D9D2BF] rounded-2xl w-full max-w-md shadow-2xl relative z-10 p-6 space-y-4"
            >
              <div className="flex justify-between items-center pb-2 border-b border-[#D9D2BF]">
                <h4 className="font-serif font-extrabold text-lg text-[#12251C]">Create Project Task</h4>
                <button onClick={() => setIsAddTaskOpen(false)} className="p-1 hover:bg-[#EBE5D2] rounded-lg text-[#12251C]/60">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateTaskSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-[10px] text-[#1F4A38] uppercase tracking-wider font-bold mb-1">Task Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Wireframe Settings view"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-xs text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-[#1F4A38] uppercase tracking-wider font-bold mb-1">Description</label>
                  <textarea
                    placeholder="Task details and expectations..."
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    rows={3}
                    className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-xs text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230] resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] text-[#1F4A38] uppercase tracking-wider font-bold mb-1">Category</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-xs text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]"
                    >
                      {["Frontend", "Backend", "Authentication", "Database", "Testing", "Deployment", "Documentation", "Presentation"].map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] text-[#1F4A38] uppercase tracking-wider font-bold mb-1">Priority</label>
                    <select
                      value={newPriority}
                      onChange={(e) => setNewPriority(e.target.value as Task["priority"])}
                      className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-xs text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]"
                    >
                      {["Low", "Medium", "High", "Critical"].map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] text-[#1F4A38] uppercase tracking-wider font-bold mb-1">Assignee</label>
                    <select
                      value={newAssignee}
                      onChange={(e) => setNewAssignee(e.target.value)}
                      className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-xs text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]"
                    >
                      {activeProject.members.map((name) => (
                        <option key={name} value={name}>{name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] text-[#1F4A38] uppercase tracking-wider font-bold mb-1">Deadline</label>
                    <input
                      type="date"
                      required
                      value={newDeadline}
                      onChange={(e) => setNewDeadline(e.target.value)}
                      className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-xs text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#1F4A38] hover:bg-[#16382A] text-[#F4F0E4] rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-all shadow-xs border-0"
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
