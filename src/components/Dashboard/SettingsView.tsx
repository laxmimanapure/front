import { useState } from "react";
import { useGoalPod } from "../../context/GoalPodContext";
import { Shield, Save, LogOut } from "lucide-react";

interface SettingsViewProps {
  onLogout?: () => void;
}

export default function SettingsView({ onLogout }: SettingsViewProps) {
  const { user } = useGoalPod();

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
    <div className="max-w-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 p-6 sm:p-8 rounded-3xl space-y-6 animate-fade-in">
      
      {/* Title */}
      <div className="border-b border-slate-50 dark:border-slate-850 pb-4">
        <h3 className="text-[15px] font-heading font-extrabold text-slate-950 dark:text-white">Workspace Configuration</h3>
        <p className="text-[12.5px] text-slate-450 mt-0.5 font-medium">Manage your personal settings, notification relays, and coaching styles.</p>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-5">
        
        {/* Profile Block */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold mb-2">Display Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-2.5 text-[13px] focus:outline-none focus:border-purple-500 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold mb-2">Email Address</label>
            <input
              type="email"
              required
              disabled
              value={email}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-2.5 text-[13px] opacity-70 cursor-not-allowed dark:text-white"
            />
          </div>
        </div>

        {/* Roles details */}
        <div>
          <label className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold mb-2">Account Role Assignment</label>
          <div className="flex gap-3 bg-slate-50 dark:bg-slate-950/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-850/50">
            <Shield className="w-5 h-5 text-purple-600 shrink-0" />
            <div className="space-y-0.5">
              <span className="text-[12.5px] font-bold text-slate-850 dark:text-white block">{role}</span>
              <span className="text-[11px] text-slate-450 leading-relaxed block">
                Your role provides full administrative rights for creation of Goals & Projects, including task breakdowns and sprint planning recommendations.
              </span>
            </div>
          </div>
        </div>

        {/* Preferences selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold mb-2">Reminder Preferences</label>
            <select
              value={reminderPref}
              onChange={(e) => setReminderPref(e.target.value)}
              className="w-full bg-slate-550/5 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 text-[13px] dark:text-white font-medium"
            >
              <option value="Email & Socket Alerts">Email & Socket Alerts</option>
              <option value="Only Socket Live Events">Only Socket Live Events</option>
              <option value="Do Not Disturb">Do Not Disturb</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 uppercase tracking-wider font-bold mb-2">Audio Journaling Engine</label>
            <select
              value={audioPref}
              onChange={(e) => setAudioPref(e.target.value)}
              className="w-full bg-slate-550/5 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 text-[13px] dark:text-white font-medium"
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
            className="px-6 py-2.5 bg-slate-900 dark:bg-purple-600 hover:bg-purple-750 text-white rounded-xl text-[12.5px] font-bold cursor-pointer transition-all flex items-center justify-center gap-1.5 shadow-xs border-0"
          >
            <Save className="w-4 h-4" /> Save Settings
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="px-6 py-2.5 bg-transparent hover:bg-rose-50/40 dark:hover:bg-rose-950/40 text-rose-605 border border-rose-205 dark:border-rose-905 hover:border-rose-305 rounded-xl text-[12.5px] font-bold cursor-pointer transition-all flex items-center justify-center gap-1.5"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

      </form>

    </div>
  );
}
