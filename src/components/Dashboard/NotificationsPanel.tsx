import { motion } from "framer-motion";
import { X, Bell, Shield, AlertTriangle, Trophy, Clock, CheckCircle } from "lucide-react";
import { useGoalPod } from "../../context/GoalPodContext";

interface NotificationsPanelProps {
  onClose: () => void;
}

export default function NotificationsPanel({ onClose }: NotificationsPanelProps) {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useGoalPod();

  const getIcon = (type: string) => {
    switch (type) {
      case "streak_at_risk":
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case "rescue_started":
        return <Shield className="w-5 h-5 text-purple-600" />;
      case "challenge_ready":
        return <Trophy className="w-5 h-5 text-amber-500" />;
      case "weekly_reflection_ready":
        return <Clock className="w-5 h-5 text-indigo-500" />;
      case "task_stalled":
        return <AlertTriangle className="w-5 h-5 text-orange-500" />;
      case "milestone_achieved":
        return <CheckCircle className="w-5 h-5 text-emerald-500" />;
      case "peer_nudge":
        return <Bell className="w-5 h-5 text-pink-500 animate-bounce" />;
      default:
        return <Bell className="w-5 h-5 text-slate-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-slate-900/30 dark:bg-slate-950/50 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Drawer */}
      <motion.div
        initial={{ x: 380 }}
        animate={{ x: 0 }}
        exit={{ x: 380 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
        className="w-full max-w-sm bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col justify-between z-50 relative h-full shadow-2xl p-6"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-purple-600" />
              <span className="font-heading font-extrabold text-[16px] text-slate-950 dark:text-white">Notifications</span>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-slate-400">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Actions */}
          <div className="py-3 flex justify-between items-center text-[12px]">
            <span className="text-slate-400 font-medium">
              {notifications.filter((n) => !n.isRead).length} Unread Notifications
            </span>
            <button
              onClick={markAllNotificationsRead}
              className="text-purple-600 dark:text-purple-400 font-bold hover:underline cursor-pointer"
            >
              Mark all read
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto no-scrollbar space-y-3.5 pt-2">
            {notifications.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-[13px]">
                No new notifications.
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => markNotificationRead(n.id)}
                  className={`flex gap-3.5 p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    n.isRead
                      ? "bg-slate-50/50 dark:bg-slate-950/20 border-slate-100 dark:border-slate-850"
                      : "bg-purple-50/20 dark:bg-purple-950/10 border-purple-100/40 dark:border-purple-900/30 hover:bg-purple-50/30"
                  }`}
                >
                  <div className="shrink-0 mt-0.5">{getIcon(n.type)}</div>
                  <div className="flex-1 space-y-1">
                    <p className="text-[12.5px] leading-relaxed text-slate-700 dark:text-slate-350 font-medium">
                      {n.message}
                    </p>
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-450 uppercase font-mono">
                      <span>{n.mode === "goal" ? "Goal Mode" : "Project Mode"}</span>
                      <span>{n.date}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
