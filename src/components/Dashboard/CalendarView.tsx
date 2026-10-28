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
      case 0: return "bg-[#EBE5D2] hover:bg-[#D9D2BF]";
      case 1: return "bg-[#5F8F6B]/30 hover:bg-[#5F8F6B]/45";
      case 2: return "bg-[#5F8F6B]/60 hover:bg-[#5F8F6B]/75";
      case 3: return "bg-[#5F8F6B] hover:bg-[#4E7A58]";
      case 4: return "bg-[#1F4A38] hover:bg-[#2E6A52]";
      default: return "bg-[#EBE5D2]";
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
    <div className="bg-white border border-[#D9D2BF] p-6 rounded-2xl space-y-6 animate-fade-in shadow-xs">
      
      {/* Header & Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D9D2BF] pb-4">
        <div>
          <h3 className="text-[17px] font-serif font-extrabold text-[#12251C]">Check-in Contribution Calendar</h3>
          <p className="text-[12.5px] text-[#12251C]/70 mt-0.5 font-sans font-medium">Historical check-in logs and consistency map.</p>
        </div>
        
        <div>
          <select
            value={selectedPodId}
            onChange={(e) => setSelectedPodId(e.target.value)}
            className="bg-white border border-[#D9D2BF] text-[#12251C] rounded-full px-4 py-2 text-[12.5px] font-bold focus:outline-none focus:border-[#1F4A38] shadow-xs cursor-pointer font-sans"
          >
            {pods.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* GitHub Style Contribution Grid */}
      <div className="overflow-x-auto pb-4 no-scrollbar w-full max-w-full min-w-0 font-sans">
        <div className="flex gap-1 md:gap-3 justify-center md:justify-center items-start py-2">
          
          {/* Y Axis Row Labels with Top Spacer */}
          <div className="flex flex-col gap-1 md:gap-1.5">
            <div className="h-2 min-[375px]:h-2.5 md:h-4.5 select-none" />
            <div className="grid grid-rows-7 gap-0.5 min-[375px]:gap-1 md:gap-1.5 text-[7px] min-[375px]:text-[8px] md:text-[9.5px] font-bold text-[#12251C]/60 uppercase pr-0.5 md:pr-1 select-none">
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
            <div className="grid grid-cols-24 gap-0.5 min-[375px]:gap-1 md:gap-1.5 text-[7px] min-[375px]:text-[8px] md:text-[9.5px] font-bold text-[#12251C]/60 select-none">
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
      <div className="flex justify-between items-center text-[11px] font-bold text-[#12251C]/65 border-t border-[#D9D2BF] pt-4 font-sans">
        <div className="flex items-center gap-1.5">
          <span>Less</span>
          <div className="w-3.5 h-3.5 rounded bg-[#EBE5D2] border border-[#D9D2BF]/40" />
          <div className="w-3.5 h-3.5 rounded bg-[#5F8F6B]/30" />
          <div className="w-3.5 h-3.5 rounded bg-[#5F8F6B]/60" />
          <div className="w-3.5 h-3.5 rounded bg-[#5F8F6B]" />
          <div className="w-3.5 h-3.5 rounded bg-[#1F4A38]" />
          <span>More</span>
        </div>

        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-[#1F4A38]" />
          <span className="font-sans font-medium text-[11px]">Colors reflect daily completion intensity</span>
        </div>
      </div>

    </div>
  );
}
