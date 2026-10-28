import { useState } from "react";
import { useGoalPod } from "../../context/GoalPodContext";
import { Shield, Save, LogOut } from "lucide-react";

interface SettingsViewProps {
  onLogout?: () => void;
}

export default function SettingsView({ onLogout }: SettingsViewProps) {
  const { user, mode } = useGoalPod();
  const isGoal = mode === "goal";

  const [name, setName] = useState(user?.name || "Laxmi");
  const email = user?.email || "laxmi@goalpod.com";
  const role = "Admin (Pod-Owner)";
  const [reminderPref, setReminderPref] = useState("Email & Socket Alerts");
  const [audioPref, setAudioPref] = useState("Auto Transcription");

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Settings saved successfully!");
  };

  return (
    <div className={`max-w-2xl p-6 sm:p-8 rounded-2xl space-y-6 animate-fade-in ${
      isGoal
        ? "bg-white border border-[#D9D2BF] text-[#12251C] shadow-xs font-sans"
        : "bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850"
    }`}>
      
      {/* Title */}
      <div className={`pb-4 ${isGoal ? "border-b border-[#D9D2BF]" : "border-b border-slate-50 dark:border-slate-850"}`}>
        <h3 className={`text-[16px] font-extrabold ${isGoal ? "text-[#12251C] font-serif" : "text-slate-950 dark:text-white font-heading"}`}>Workspace Configuration</h3>
        <p className={`text-[12.5px] mt-0.5 font-medium ${isGoal ? "text-[#12251C]/70 font-sans" : "text-slate-450"}`}>Manage your personal settings, notification relays, and coaching styles.</p>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-5">
        
        {/* Profile Block */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={`block text-[11px] uppercase tracking-wider font-bold mb-2 ${isGoal ? "text-[#12251C]/70" : "text-slate-400"}`}>Display Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full rounded-xl px-4 py-2.5 text-[13px] focus:outline-none ${
                isGoal
                  ? "bg-[#F4F0E4] border border-[#D9D2BF] text-[#12251C] focus:border-[#1F4A38]"
                  : "bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 focus:border-purple-500 dark:text-white"
              }`}
            />
          </div>

          <div>
            <label className={`block text-[11px] uppercase tracking-wider font-bold mb-2 ${isGoal ? "text-[#12251C]/70" : "text-slate-400"}`}>Email Address</label>
            <input
              type="email"
              required
              disabled
              value={email}
              className={`w-full rounded-xl px-4 py-2.5 text-[13px] opacity-70 cursor-not-allowed ${
                isGoal
                  ? "bg-[#F4F0E4] border border-[#D9D2BF] text-[#12251C]"
                  : "bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 dark:text-white"
              }`}
            />
          </div>
        </div>

        {/* Roles details */}
        <div>
          <label className={`block text-[11px] uppercase tracking-wider font-bold mb-2 ${isGoal ? "text-[#12251C]/70" : "text-slate-400"}`}>Account Role Assignment</label>
          <div className={`flex gap-3 p-4 rounded-2xl border ${
            isGoal
              ? "bg-[#EBE5D2]/50 border-[#D9D2BF]"
              : "bg-slate-50 dark:bg-slate-950/40 border-slate-100 dark:border-slate-850/50"
          }`}>
            <Shield className={`w-5 h-5 shrink-0 ${isGoal ? "text-[#1F4A38]" : "text-purple-600"}`} />
            <div className="space-y-0.5">
              <span className={`text-[12.5px] font-bold block ${isGoal ? "text-[#12251C]" : "text-slate-850 dark:text-white"}`}>{role}</span>
              <span className={`text-[11px] leading-relaxed block ${isGoal ? "text-[#12251C]/70" : "text-slate-450"}`}>
                Your role provides full administrative rights for creation of Goals & Projects, including task breakdowns and sprint planning recommendations.
              </span>
            </div>
          </div>
        </div>

        {/* Preferences selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={`block text-[11px] uppercase tracking-wider font-bold mb-2 ${isGoal ? "text-[#12251C]/70" : "text-slate-400"}`}>Reminder Preferences</label>
            <select
              value={reminderPref}
              onChange={(e) => setReminderPref(e.target.value)}
              className={`w-full rounded-xl px-3 py-2.5 text-[13px] font-medium ${
                isGoal
                  ? "bg-[#F4F0E4] border border-[#D9D2BF] text-[#12251C]"
                  : "bg-slate-550/5 border border-slate-200 dark:border-slate-800 dark:text-white"
              }`}
            >
              <option value="Email & Socket Alerts">Email & Socket Alerts</option>
              <option value="Only Socket Live Events">Only Socket Live Events</option>
              <option value="Do Not Disturb">Do Not Disturb</option>
            </select>
          </div>

          <div>
            <label className={`block text-[11px] uppercase tracking-wider font-bold mb-2 ${isGoal ? "text-[#12251C]/70" : "text-slate-400"}`}>Audio Journaling Engine</label>
            <select
              value={audioPref}
              onChange={(e) => setAudioPref(e.target.value)}
              className={`w-full rounded-xl px-3 py-2.5 text-[13px] font-medium ${
                isGoal
                  ? "bg-[#F4F0E4] border border-[#D9D2BF] text-[#12251C]"
                  : "bg-slate-550/5 border border-slate-200 dark:border-slate-800 dark:text-white"
              }`}
            >
              <option value="Auto Transcription">Auto Speech API Transcription</option>
              <option value="Manual Log Fallback">Manual Log Fallback</option>
            </select>
          </div>
        </div>

        {/* Actions Button */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="submit"
            className={`px-6 py-2.5 rounded-xl text-[12.5px] font-bold cursor-pointer transition-all flex items-center justify-center gap-1.5 shadow-xs border-0 ${
              isGoal
                ? "bg-[#1F4A38] hover:bg-[#2E6A52] text-[#F4F0E4]"
                : "bg-slate-900 dark:bg-purple-600 hover:bg-purple-750 text-white"
            }`}
          >
            <Save className="w-4 h-4" /> Save Settings
          </button>

          <button
            type="button"
            onClick={onLogout}
            className={`px-6 py-2.5 rounded-xl text-[12.5px] font-bold cursor-pointer transition-all flex items-center justify-center gap-1.5 ${
              isGoal
                ? "bg-transparent hover:bg-[#BC4B4B]/10 text-[#BC4B4B] border border-[#BC4B4B]/30 hover:border-[#BC4B4B]/60"
                : "bg-transparent hover:bg-rose-50/40 dark:hover:bg-rose-950/40 text-rose-605 border border-rose-205 dark:border-rose-905 hover:border-rose-305"
            }`}
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

      </form>

    </div>
  );
}
