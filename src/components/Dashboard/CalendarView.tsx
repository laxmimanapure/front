import { useState, useEffect } from "react";
import { useGoalPod } from "../../context/GoalPodContext";
import { HelpCircle } from "lucide-react";
import { podsService } from "../../services/pods";

export default function CalendarView() {
  const { pods } = useGoalPod();
  const [selectedPodId, setSelectedPodId] = useState(pods[0]?.id || "");
  const [checkinsList, setCheckinsList] = useState<any[]>([]);

  useEffect(() => {
    if (pods.length > 0 && !selectedPodId) {
      setSelectedPodId(pods[0].id);
    }
  }, [pods, selectedPodId]);

  useEffect(() => {
    if (selectedPodId) {
      const fetchCheckins = async () => {
        const list = await podsService.getCheckIns(selectedPodId);
        if (list) {
          setCheckinsList(list);
        }
      };
      fetchCheckins();
    }
  }, [selectedPodId]);

  const rows = 7;
  const cols = 24;

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getIntensityClass = (value: number) => {
    switch (value) {
      case 0: return "bg-slate-100 dark:bg-slate-850 hover:bg-slate-200";
      case 1: return "bg-purple-200/50 dark:bg-purple-950/40 text-purple-700 hover:bg-purple-200";
      case 2: return "bg-purple-300 dark:bg-purple-900/60 text-white hover:bg-purple-400";
      case 3: return "bg-purple-500 dark:bg-purple-700 text-white hover:bg-purple-600";
      case 4: return "bg-purple-700 dark:bg-purple-500 text-white hover:bg-purple-800";
      default: return "bg-slate-100 dark:bg-slate-850";
    }
  };

  const generateGridData = () => {
    const data: { checkins: number; mood: string; date: string }[][] = [];
    for (let r = 0; r < rows; r++) {
      const rowData = [];
      for (let c = 0; c < cols; c++) {
        const daysAgo = (cols - 1 - c) * 7 + (6 - r);
        const cellDate = new Date();
        cellDate.setDate(cellDate.getDate() - daysAgo);
        const cellDateStr = cellDate.toLocaleDateString("sv", { timeZone: "Asia/Kolkata" });

        const dayCheckins = checkinsList.filter(cLog => cLog.dateString === cellDateStr);
        const checkinsCount = dayCheckins.length;
        const latestMood = checkinsCount > 0 ? dayCheckins[dayCheckins.length - 1].mood : "";

        rowData.push({
          checkins: Math.min(4, checkinsCount),
          mood: latestMood,
          date: cellDateStr
        });
      }
      data.push(rowData);
    }
    return data;
  };

  const gridData = generateGridData();

  const getMonthLabels = () => {
    const labels: { text: string; colIdx: number }[] = [];
    let lastMonth = "";
    for (let c = 0; c < cols; c++) {
      const daysAgo = (cols - 1 - c) * 7 + 6;
      const d = new Date();
      d.setDate(d.getDate() - daysAgo);
      const mName = d.toLocaleString("default", { month: "short" });
      if (mName !== lastMonth) {
        labels.push({ text: mName, colIdx: c });
        lastMonth = mName;
      }
    }
    return labels;
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 p-6 rounded-3xl space-y-6 animate-fade-in">
      
      {/* Header & Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-50 dark:border-slate-850 pb-4">
        <div>
          <h3 className="text-[15px] font-heading font-extrabold text-slate-950 dark:text-white">Check-in Contribution Calendar</h3>
          <p className="text-[12.5px] text-slate-450 mt-0.5 font-medium">Historical check-in logs and consistency map.</p>
        </div>
        
        <div>
          <select
            value={selectedPodId}
            onChange={(e) => setSelectedPodId(e.target.value)}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2 text-[12.5px] font-bold dark:text-white focus:outline-none focus:border-purple-500 shadow-sm cursor-pointer"
          >
            {pods.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* GitHub Style Contribution Grid */}
      <div className="overflow-x-auto pb-4 no-scrollbar w-full max-w-full min-w-0">
        <div className="flex gap-1 md:gap-3 justify-center md:justify-center items-start py-2">
          
          {/* Y Axis Row Labels with Top Spacer */}
          <div className="flex flex-col gap-1 md:gap-1.5">
            <div className="h-2 min-[375px]:h-2.5 md:h-4.5 select-none" />
            <div className="grid grid-rows-7 gap-0.5 min-[375px]:gap-1 md:gap-1.5 text-[7px] min-[375px]:text-[8px] md:text-[9px] font-bold text-slate-400 uppercase pr-0.5 md:pr-1 select-none">
              {daysOfWeek.map((day, idx) => (
                <div key={day} className="h-2 min-[375px]:h-2.5 md:h-4.5 flex items-center justify-end">
                  {idx % 2 === 1 && day}
                </div>
              ))}
            </div>
          </div>

          {/* Grid Block Container (Month labels + Grid blocks) */}
          <div className="flex flex-col gap-1 md:gap-1.5">
            {/* Month Labels */}
            <div className="grid grid-cols-24 gap-0.5 min-[375px]:gap-1 md:gap-1.5 text-[7px] min-[375px]:text-[8px] md:text-[9.5px] font-bold text-slate-400 select-none">
              {getMonthLabels().map((label, idx) => (
                <div
                  key={idx}
                  className="text-left truncate"
                  style={{ gridColumnStart: label.colIdx + 1 }}
                >
                  {label.text}
                </div>
              ))}
            </div>

            {/* Grid Blocks */}
            <div className="grid grid-cols-24 gap-0.5 min-[375px]:gap-1 md:gap-1.5">
              {Array.from({ length: cols }).map((_, cIdx) => (
                <div key={cIdx} className="grid grid-rows-7 gap-0.5 min-[375px]:gap-1 md:gap-1.5">
                  {Array.from({ length: rows }).map((_, rIdx) => {
                    const cell = gridData[rIdx]?.[cIdx] || { checkins: 0, mood: "", date: "" };
                    return (
                      <div
                        key={rIdx}
                        title={`${cell.date}: ${cell.checkins} completion logs ${cell.mood ? `(${cell.mood})` : ""}`}
                        className={`w-2 h-2 min-[375px]:w-2.5 min-[375px]:h-2.5 md:w-4.5 md:h-4.5 rounded-[2px] md:rounded-[4px] transition-all cursor-pointer ${getIntensityClass(cell.checkins)}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Legends info */}
      <div className="flex justify-between items-center text-[11px] font-bold text-slate-400 border-t border-slate-50 dark:border-slate-850/50 pt-4">
        <div className="flex items-center gap-1">
          <span>Less</span>
          <div className="w-3.5 h-3.5 rounded bg-slate-100 dark:bg-slate-850" />
          <div className="w-3.5 h-3.5 rounded bg-purple-200/50" />
          <div className="w-3.5 h-3.5 rounded bg-purple-300" />
          <div className="w-3.5 h-3.5 rounded bg-purple-500" />
          <div className="w-3.5 h-3.5 rounded bg-purple-700" />
          <span>More</span>
        </div>

        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-slate-400" />
          <span>Colors reflect daily completion intensity</span>
        </div>
      </div>

    </div>
  );
}
