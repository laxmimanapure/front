import { useState } from "react";
import { motion } from "framer-motion";
import { X, Users, Target, Folder, CheckSquare } from "lucide-react";
import { useGoalPod } from "../../context/GoalPodContext";

interface ModalProps {
  onClose: () => void;
}

// 1. Create Pod Modal
export function CreatePodModal({ onClose }: ModalProps & { onCreate: (pod: any) => void }) {
  const { createPod } = useGoalPod();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);
  const [category, setCategory] = useState("Study");
  const [style, setStyle] = useState("Daily");
  const [maxMembers, setMaxMembers] = useState(6);
  const [goalTitle, setGoalTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createPod({
      name,
      description,
      category,
      style,
      maxMembers,
      isPrivate,
      goalTitle: goalTitle || "Check-in daily"
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-[#12251C]/40 backdrop-blur-xs" onClick={onClose} />
      <motion.div initial={{ opacity: 0, scale: 0.96, y: 15 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 15 }} className="bg-white border border-[#D9D2BF] rounded-2xl w-full max-w-lg shadow-2xl relative z-10 overflow-hidden font-sans">
        <div className="flex items-center justify-between p-6 border-b border-[#D9D2BF]">
          <h3 className="text-lg font-serif font-extrabold text-[#12251C] flex items-center gap-2">
            <Target className="w-5 h-5 text-[#1F4A38]" />
            Create Goal Pod
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-[#EBE5D2] rounded-lg text-[#12251C]/60"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto no-scrollbar">
          <div>
            <label className="text-[11px] font-bold text-[#1F4A38] uppercase mb-1.5 block tracking-wider">Pod Name</label>
            <input type="text" required placeholder="e.g. DSA Warriors" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-[13px] text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]" />
          </div>
          <div>
            <label className="text-[11px] font-bold text-[#1F4A38] uppercase mb-1.5 block tracking-wider">Description</label>
            <textarea required placeholder="A group for students preparing DSA together." value={description} onChange={(e) => setDescription(e.target.value)} rows={2} className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-[13px] text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230] resize-none" />
          </div>
          <div>
            <label className="text-[11px] font-bold text-[#1F4A38] uppercase mb-1.5 block tracking-wider">Initial Goal / Habit Title</label>
            <input type="text" required placeholder="e.g. Solve 5 LeetCode Questions" value={goalTitle} onChange={(e) => setGoalTitle(e.target.value)} className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-[13px] text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-bold text-[#1F4A38] uppercase mb-1.5 block tracking-wider">Goal Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-[13px] text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]">
                {["Study", "Fitness", "Career", "Personal Growth", "Health", "Other"].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[11px] font-bold text-[#1F4A38] uppercase mb-1.5 block tracking-wider">Max Members (Max 8)</label>
              <input type="number" min={2} max={8} required value={maxMembers} onChange={(e) => setMaxMembers(Number(e.target.value))} className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-[13px] text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-bold text-[#1F4A38] uppercase mb-1.5 block tracking-wider">Accountability Frequency</label>
              <select value={style} onChange={(e) => setStyle(e.target.value)} className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-[13px] text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]">
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-bold text-[#1F4A38] uppercase mb-1.5 block tracking-wider">Privacy Visibility</label>
              <select value={isPrivate ? "private" : "public"} onChange={(e) => setIsPrivate(e.target.value === "private")} className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-[13px] text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]">
                <option value="public">Public (anyone can join)</option>
                <option value="private">Private (requires invite code)</option>
              </select>
            </div>
          </div>
          <button type="submit" className="w-full py-3 bg-[#1F4A38] hover:bg-[#2E6A52] text-[#F4F0E4] rounded-full text-[13.5px] font-bold transition-all shadow-sm hover:translate-y-[-2px] hover:shadow-[0_3px_0_#F2C230] cursor-pointer border-0">Create Pod</button>
        </form>
      </motion.div>
    </div>
  );
}

// 2. Join Pod Modal
export function JoinPodModal({ onClose }: ModalProps & { onJoin: (pod: any) => void }) {
  const { joinPod } = useGoalPod();
  const [inviteCode, setInviteCode] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteCode.trim()) return;
    const success = await joinPod(inviteCode.trim());
    if (success) {
      alert("Successfully joined Pod!");
      onClose();
    } else {
      alert("Invalid Invite Code! Must be 8 characters.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-[#12251C]/40 backdrop-blur-xs" onClick={onClose} />
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} className="bg-white border border-[#D9D2BF] rounded-2xl w-full max-w-sm shadow-2xl relative z-10 p-6 space-y-4 font-sans">
        <div className="flex justify-between items-center pb-2 border-b border-[#D9D2BF]">
          <h3 className="font-serif font-extrabold text-[16px] text-[#12251C] flex items-center gap-1.5">
            <Users className="w-5 h-5 text-[#1F4A38]" /> Join accountability Pod
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-[#EBE5D2] rounded-lg text-[#12251C]/60"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] text-[#1F4A38] uppercase font-bold mb-1.5 tracking-wider">Enter 8-character invite code</label>
            <input type="text" required placeholder="e.g. DSA4LIFE" value={inviteCode} onChange={(e) => setInviteCode(e.target.value)} className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2.5 text-[13px] text-center font-bold tracking-widest text-[#1F4A38] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]" />
          </div>
          <button type="submit" className="w-full py-3 bg-[#1F4A38] hover:bg-[#2E6A52] text-[#F4F0E4] rounded-full text-[13px] font-bold cursor-pointer transition-all hover:translate-y-[-2px] hover:shadow-[0_3px_0_#F2C230] border-0">Join Pod</button>
        </form>
      </motion.div>
    </div>
  );
}

// 3. Create Project Modal
export function CreateProjectModal({ onClose }: ModalProps & { onCreate: (proj: any) => void }) {
  const { createProject } = useGoalPod();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [techStack, setTechStack] = useState("");
  const [githubRepo, setGithubRepo] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createProject({ name, description, techStack, githubRepo, deadline });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-[#12251C]/40 backdrop-blur-xs" onClick={onClose} />
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} className="bg-white border border-[#D9D2BF] rounded-2xl w-full max-w-md shadow-2xl relative z-10 p-6 space-y-4 font-sans">
        <div className="flex justify-between items-center pb-2 border-b border-[#D9D2BF]">
          <h3 className="font-serif font-extrabold text-[16px] text-[#12251C] flex items-center gap-1.5">
            <Folder className="w-5 h-5 text-[#1F4A38]" /> Create Team Project
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-[#EBE5D2] rounded-lg text-[#12251C]/60"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] text-[#1F4A38] uppercase font-bold mb-1.5 tracking-wider">Project Name</label>
            <input type="text" required placeholder="e.g. Smart Attendance System" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-[13px] text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]" />
          </div>
          <div>
            <label className="block text-[11px] text-[#1F4A38] uppercase font-bold mb-1.5 tracking-wider">Description</label>
            <textarea placeholder="Deconstruct project features..." value={description} onChange={(e) => setDescription(e.target.value)} rows={2} className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-[13px] text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230] resize-none" />
          </div>
          <div>
            <label className="block text-[11px] text-[#1F4A38] uppercase font-bold mb-1.5 tracking-wider">GitHub Repository</label>
            <input type="text" placeholder="github.com/laxmi/smart-attendance" value={githubRepo} onChange={(e) => setGithubRepo(e.target.value)} className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-[13px] text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] text-[#1F4A38] uppercase font-bold mb-1.5 tracking-wider">Tech Stack (comma sep)</label>
              <input type="text" placeholder="React, NodeJS" value={techStack} onChange={(e) => setTechStack(e.target.value)} className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-[13px] text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]" />
            </div>
            <div>
              <label className="block text-[11px] text-[#1F4A38] uppercase font-bold mb-1.5 tracking-wider">Deadline</label>
              <input type="date" required value={deadline} onChange={(e) => setDeadline(e.target.value)} className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-[13px] text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]" />
            </div>
          </div>
          <button type="submit" className="w-full py-3 bg-[#1F4A38] hover:bg-[#2E6A52] text-[#F4F0E4] rounded-full text-[13.5px] font-bold transition-all shadow-sm hover:translate-y-[-2px] hover:shadow-[0_3px_0_#F2C230] cursor-pointer border-0">Create Project</button>
        </form>
      </motion.div>
    </div>
  );
}

// 4. Join Project Modal
export function JoinProjectModal({ onClose }: ModalProps & { onJoin: (proj: any) => void }) {
  const { joinProject } = useGoalPod();
  const [inviteCode, setInviteCode] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteCode.trim()) return;
    const success = await joinProject(inviteCode.trim());
    if (success) {
      alert("Successfully connected to project!");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-[#12251C]/40 backdrop-blur-xs" onClick={onClose} />
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} className="bg-white border border-[#D9D2BF] rounded-2xl w-full max-w-sm shadow-2xl relative z-10 p-6 space-y-4 font-sans">
        <div className="flex justify-between items-center pb-2 border-b border-[#D9D2BF]">
          <h3 className="font-serif font-extrabold text-[16px] text-[#12251C] flex items-center gap-1.5">
            <Users className="w-5 h-5 text-[#1F4A38]" /> Join Project Mode
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-[#EBE5D2] rounded-lg text-[#12251C]/60"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] text-[#1F4A38] uppercase font-bold mb-1.5 tracking-wider">Enter project invitation code</label>
            <input type="text" required placeholder="e.g. 64f1..." value={inviteCode} onChange={(e) => setInviteCode(e.target.value)} className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2.5 text-[13px] text-center font-bold tracking-wider text-[#1F4A38] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]" />
          </div>
          <button type="submit" className="w-full py-3 bg-[#1F4A38] hover:bg-[#2E6A52] text-[#F4F0E4] rounded-full text-[13px] font-bold cursor-pointer transition-all hover:translate-y-[-2px] hover:shadow-[0_3px_0_#F2C230] border-0">Connect Project</button>
        </form>
      </motion.div>
    </div>
  );
}

// 5. Daily Check-in Modal
export function CheckInModal({ onClose, initialGoalId }: ModalProps & { initialGoalId?: string }) {
  const { activePod, checkInGoal } = useGoalPod();
  const [selectedGoalId, setSelectedGoalId] = useState(initialGoalId || activePod?.goals[0]?.id || "");
  const [mood, setMood] = useState("motivated");
  const [note, setNote] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePod || !selectedGoalId) return;
    checkInGoal(activePod.id, selectedGoalId, mood, note || "Checked in habit!");
    onClose();
  };

  const moods = [
    { val: "motivated", emoji: "⚡" },
    { val: "happy", emoji: "😊" },
    { val: "focused", emoji: "🎯" },
    { val: "stressed", emoji: "🤯" },
    { val: "energetic", emoji: "🔋" }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-[#12251C]/40 backdrop-blur-xs" onClick={onClose} />
      <motion.div initial={{ opacity: 0, scale: 0.96, y: 15 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 15 }} className="bg-white border border-[#D9D2BF] rounded-2xl w-full max-w-md shadow-2xl relative z-10 overflow-hidden p-6 space-y-4 font-sans">
        
        <div className="flex justify-between items-center pb-3 border-b border-[#D9D2BF]">
          <h3 className="font-serif font-extrabold text-[16px] text-[#12251C] flex items-center gap-1.5">
            <CheckSquare className="w-5 h-5 text-[#1F4A38]" /> Daily Habit Check-in
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-[#EBE5D2] rounded-lg text-[#12251C]/60"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] text-[#1F4A38] uppercase font-bold mb-1.5 tracking-wider">Select Habit Goal</label>
            <select
              value={selectedGoalId}
              onChange={(e) => setSelectedGoalId(e.target.value)}
              className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2.5 text-[13px] text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]"
            >
              {activePod?.goals.map((g) => (
                <option key={g.id} value={g.id}>{g.title}</option>
              ))}
            </select>
          </div>

          {/* Mood selector */}
          <div>
            <label className="block text-[11px] text-[#1F4A38] uppercase font-bold mb-2 tracking-wider">How are you feeling today?</label>
            <div className="flex justify-between gap-1.5">
              {moods.map((m) => (
                <button
                  type="button"
                  key={m.val}
                  onClick={() => setMood(m.val)}
                  className={`flex-1 flex flex-col items-center justify-center p-2 rounded-xl border text-[11px] font-bold capitalize transition-all cursor-pointer ${
                    mood === m.val
                      ? "bg-[#1F4A38] border-[#1F4A38] text-[#F4F0E4] shadow-xs"
                      : "bg-white border-[#D9D2BF] hover:bg-[#EBE5D2] text-[#12251C]"
                  }`}
                >
                  <span className="text-xl mb-1">{m.emoji}</span>
                  {m.val}
                </button>
              ))}
            </div>
          </div>

          {/* Note */}
          <div>
            <label className="block text-[11px] text-[#1F4A38] uppercase font-bold mb-1.5 tracking-wider">Optional Note</label>
            <input
              type="text"
              placeholder="Today went great, did..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-[13px] text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#1F4A38] hover:bg-[#2E6A52] text-[#F4F0E4] rounded-full text-[13px] font-bold cursor-pointer flex items-center justify-center gap-1 transition-all hover:translate-y-[-2px] hover:shadow-[0_3px_0_#F2C230] border-0"
          >
            Submit Daily Check-in
          </button>
        </form>

      </motion.div>
    </div>
  );
}

// 6. Create Goal Modal
export function CreateGoalModal({ onClose }: ModalProps) {
  const { activePod, createGoal } = useGoalPod();
  const [title, setTitle] = useState("");
  const [frequency, setFrequency] = useState("Daily");
  const [startDate, setStartDate] = useState(new Date().toISOString().split("T")[0]);
  const [endDate, setEndDate] = useState(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePod || !title.trim()) return;

    await createGoal(activePod.id, {
      title,
      frequency,
      startDate,
      endDate
    });

    alert("Goal created successfully in Pod!");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-[#12251C]/40 backdrop-blur-xs" onClick={onClose} />
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} className="bg-white border border-[#D9D2BF] rounded-2xl w-full max-w-sm shadow-2xl relative z-10 p-6 space-y-4 font-sans">
        
        <div className="flex justify-between items-center pb-3 border-b border-[#D9D2BF]">
          <h3 className="font-serif font-extrabold text-[16px] text-[#12251C] flex items-center gap-1.5">
            <Target className="w-5 h-5 text-[#1F4A38]" /> Add Pod Shared Goal
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-[#EBE5D2] rounded-lg text-[#12251C]/60"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] text-[#1F4A38] uppercase font-bold mb-1.5 tracking-wider">Goal Title</label>
            <input type="text" required placeholder="e.g. Read 20 pages daily" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-[13px] text-[#12251C] focus:outline-none focus:border-[#1F4A38] focus:ring-2 focus:ring-[#F2C230]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] text-[#1F4A38] uppercase font-bold mb-1.5 tracking-wider">Start Date</label>
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-[13px] text-[#12251C]" />
            </div>
            <div>
              <label className="block text-[11px] text-[#1F4A38] uppercase font-bold mb-1.5 tracking-wider">End Date</label>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-[13px] text-[#12251C]" />
            </div>
          </div>
          <div>
            <label className="block text-[11px] text-[#1F4A38] uppercase font-bold mb-1.5 tracking-wider">Frequency</label>
            <select value={frequency} onChange={(e) => setFrequency(e.target.value)} className="w-full bg-white border border-[#D9D2BF] rounded-xl px-3 py-2 text-[13px] text-[#12251C]">
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
            </select>
          </div>

          <button type="submit" className="w-full py-3 bg-[#1F4A38] hover:bg-[#2E6A52] text-[#F4F0E4] rounded-full text-[13px] font-bold cursor-pointer transition-all hover:translate-y-[-2px] hover:shadow-[0_3px_0_#F2C230] border-0">Create Goal</button>
        </form>

      </motion.div>
    </div>
  );
}
