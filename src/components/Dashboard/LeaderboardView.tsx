import { useState, useEffect } from "react";
import { useGoalPod } from "../../context/GoalPodContext";
import { Flame, Loader2 } from "lucide-react";
import { leaderboardService } from "../../services/leaderboard";

export default function LeaderboardView() {
  const { mode } = useGoalPod();
  const [filter, setFilter] = useState<"week" | "month" | "all">("all");
  const [goalLeaderboard, setGoalLeaderboard] = useState<any[]>([]);
  const [projectLeaderboard, setProjectLeaderboard] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      setLoading(true);
      const data = await leaderboardService.getLeaderboard();
      if (data) {
        setGoalLeaderboard(data.goal || []);
        setProjectLeaderboard(data.project || []);
      }
      setLoading(false);
    };
    fetchLeaderboard();
  }, [mode, filter]);

  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 1: return <span className="text-xl">🥇</span>;
      case 2: return <span className="text-xl">🥈</span>;
      case 3: return <span className="text-xl">🥉</span>;
      default: return <span className="text-[12.5px] font-bold text-slate-400 font-mono w-5 text-center block">{rank}</span>;
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-500 font-medium text-[14px]">
        <Loader2 className="w-5 h-5 animate-spin text-purple-600 mb-2" />
        <span>Loading Leaderboard...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header & Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div>
          <h3 className="text-[17px] font-heading font-extrabold text-slate-900 dark:text-white">Leaderboard</h3>
          <p className="text-[12.5px] text-slate-450 mt-0.5 font-medium">Celebrate consistency, collaboration, and high-impact contributions.</p>
        </div>

        {/* Filters */}
        <div className="flex gap-1.5 bg-slate-150/60 dark:bg-slate-950 p-1 rounded-xl">
          {(["week", "month", "all"] as const).map((opt) => (
            <button
              key={opt}
              onClick={() => setFilter(opt)}
              className={`px-3 py-1.5 text-[11px] font-bold uppercase rounded-lg cursor-pointer transition-all ${
                filter === opt
                  ? "bg-white dark:bg-slate-900 text-purple-600 dark:text-purple-400 shadow-xs"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {opt === "week" ? "This Week" : opt === "month" ? "This Month" : "All Time"}
            </button>
          ))}
        </div>
      </div>

      {mode === "goal" ? (
        // GOAL MODE LEADERBOARD (XP Based)
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 rounded-3xl overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.01)]">
          <div className="p-4 bg-slate-50 dark:bg-slate-950/40 border-b border-slate-100 dark:border-slate-850 grid grid-cols-12 text-[10.5px] font-bold text-slate-400 uppercase tracking-wider">
            <div className="col-span-1">Rank</div>
            <div className="col-span-5">Member</div>
            <div className="col-span-2 text-center">Level</div>
            <div className="col-span-2 text-center">Streak</div>
            <div className="col-span-2 text-right">Total XP</div>
          </div>

          <div className="divide-y divide-slate-50 dark:divide-slate-850/50">
            {goalLeaderboard.map((m) => (
              <div 
                key={m.name}
                className="p-4 grid grid-cols-12 items-center text-[13px] hover:bg-slate-50/30 transition-colors"
              >
                <div className="col-span-1 flex items-center">{getRankBadge(m.rank)}</div>
                <div className="col-span-5 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-450 flex items-center justify-center font-bold text-[11.5px] border border-purple-200 dark:border-purple-900/40">
                    {m.avatar}
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block leading-none">{m.name}</span>
                    <span className="text-[10px] text-slate-400 block mt-1">Consistency: {m.contribution}</span>
                  </div>
                </div>
                <div className="col-span-2 text-center font-bold text-slate-700 dark:text-slate-350 font-mono">Lvl {m.level}</div>
                <div className="col-span-2 text-center">
                  <span className="inline-flex items-center gap-0.5 text-orange-500 font-bold font-mono">
                    <Flame className="w-3.5 h-3.5 fill-current" /> {m.streak}d
                  </span>
                </div>
                <div className="col-span-2 text-right font-extrabold text-slate-900 dark:text-white font-mono">{m.xp} XP</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // PROJECT MODE LEADERBOARD (Contribution Score Based)
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 rounded-3xl overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.01)]">
          <div className="p-4 bg-slate-50 dark:bg-slate-950/40 border-b border-slate-100 dark:border-slate-850 grid grid-cols-12 text-[10.5px] font-bold text-slate-400 uppercase tracking-wider">
            <div className="col-span-1">Rank</div>
            <div className="col-span-5">Contributor</div>
            <div className="col-span-2 text-center">Tasks</div>
            <div className="col-span-2 text-center">Reviews</div>
            <div className="col-span-2 text-right">Contribution</div>
          </div>

          <div className="divide-y divide-slate-50 dark:divide-slate-850/50">
            {projectLeaderboard.map((m) => (
              <div 
                key={m.name}
                className="p-4 grid grid-cols-12 items-center text-[13px] hover:bg-slate-50/30 transition-colors"
              >
                <div className="col-span-1 flex items-center">{getRankBadge(m.rank)}</div>
                <div className="col-span-5 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-bold text-[11.5px] border border-cyan-200 dark:border-cyan-900/40">
                    {m.name[0]}
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block leading-none">{m.name}</span>
                    <span className="text-[10px] text-slate-400 block mt-1">{m.role}</span>
                  </div>
                </div>
                <div className="col-span-2 text-center font-bold text-slate-700 dark:text-slate-350 font-mono">{m.tasks} Done</div>
                <div className="col-span-2 text-center font-bold text-slate-700 dark:text-slate-350 font-mono">{m.reviews} PRs</div>
                <div className="col-span-2 text-right font-extrabold text-cyan-600 font-mono">{m.score} pts</div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
