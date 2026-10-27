import { useState, useEffect } from "react";
import { Check, AlertTriangle, ShieldCheck } from "lucide-react";
import { INITIAL_RIBBON_DAYS } from "./demo-data";
import type { RibbonDayData } from "./demo-data";

export default function StreakRibbon() {
  const [days, setDays] = useState<RibbonDayData[]>(INITIAL_RIBBON_DAYS);
  const [rescued, setRescued] = useState(false);
  const [activeTooltipDay, setActiveTooltipDay] = useState<number | null>(null);
  const [staggerDone, setStaggerDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setStaggerDone(true);
    }, 1450);
    return () => window.clearTimeout(timer);
  }, []);

  const handleRescue = () => {
    if (rescued) return;
    setRescued(true);
    setDays((prev) =>
      prev.map((d) =>
        d.day === 19
          ? {
              ...d,
              status: "rescued",
              checkedInInitials: ["LM", "PS", "AN", "RK (Rescued)"],
              note: "Rescue Token deployed · Shared streak preserved"
            }
          : d
      )
    );
  };

  // On mobile (<768px), show 14 days (Days 17-30, which includes Day 19 at-risk and Day 23 today) in 2 rows of 7.
  // On desktop (>=768px), show all 30 days.
  const renderCell = (item: RibbonDayData, idx: number, isMobileSlice = false) => {
    const isPastOrToday = item.day <= 23;
    const isCompleted = item.status === "completed" || item.status === "rescued";
    const isAtRisk = item.status === "at-risk";
    const isToday = item.status === "today";
    const isTooltipOpen = activeTooltipDay === item.day && isPastOrToday;

    let cellAriaLabel = `Day ${item.day}, ${item.dateLabel}. `;
    if (isAtRisk) {
      cellAriaLabel += `At risk: teammate missed check-in. Checked in: ${item.checkedInInitials.join(", ")}. Click Rescue button below to save the streak.`;
    } else if (item.status === "rescued") {
      cellAriaLabel += `Rescued with token. Checked in: ${item.checkedInInitials.join(", ")}.`;
    } else if (isCompleted) {
      cellAriaLabel += `Completed. Checked in: ${item.checkedInInitials.join(", ")}.`;
    } else if (isToday) {
      cellAriaLabel += `Today. Checked in so far: ${item.checkedInInitials.join(", ")}.`;
    } else {
      cellAriaLabel += "Upcoming day.";
    }

    return (
      <div
        key={`${isMobileSlice ? "m" : "d"}-${item.day}`}
        className={staggerDone ? undefined : "gp-cell-animate"}
        style={{
          animationDelay: staggerDone ? undefined : `${idx * 40}ms`,
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center"
        }}
      >
        {/* Top callout for Day 19 (at risk / rescued) */}
        {item.day === 19 && (
          <div
            style={{
              position: "absolute",
              bottom: "calc(100% + 8px)",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 15,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "4px",
              whiteSpace: "nowrap"
            }}
          >
            {!rescued ? (
              <>
                <span
                  className="gp-mono"
                  style={{
                    fontSize: "0.6875rem",
                    color: "var(--at-risk)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "3px",
                    fontWeight: 600
                  }}
                >
                  <AlertTriangle size={12} strokeWidth={2} aria-hidden="true" />
                  at risk
                </span>
                <button
                  type="button"
                  onClick={handleRescue}
                  aria-label="Deploy Rescue Token to save Day 19 team streak"
                  style={{
                    minHeight: "28px",
                    padding: "3px 10px",
                    borderRadius: "999px",
                    backgroundColor: "var(--butter)",
                    color: "var(--forest-ink)",
                    border: "1.5px solid var(--forest)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.6875rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    cursor: "pointer"
                  }}
                >
                  Rescue
                </button>
              </>
            ) : (
              <span
                className="gp-mono"
                style={{
                  fontSize: "0.6875rem",
                  color: "var(--forest)",
                  backgroundColor: "var(--cream-2)",
                  border: "1px solid var(--forest)",
                  borderRadius: "999px",
                  padding: "2px 8px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px"
                }}
              >
                <ShieldCheck size={12} strokeWidth={1.75} aria-hidden="true" />
                saved
              </span>
            )}
          </div>
        )}

        {/* Tooltip on hover/focus for past & today cells */}
        {isTooltipOpen && (
          <div
            role="tooltip"
            style={{
              position: "absolute",
              bottom: item.day === 19 ? "calc(100% + 62px)" : "calc(100% + 10px)",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 30,
              backgroundColor: "var(--forest-ink)",
              color: "var(--cream)",
              padding: "8px 10px",
              borderRadius: "8px",
              whiteSpace: "nowrap",
              pointerEvents: "none",
              fontSize: "0.75rem",
              lineHeight: 1.35
            }}
          >
            <div className="gp-mono" style={{ color: "var(--butter)", fontSize: "0.6875rem" }}>
              Day {item.day} · {item.dateLabel}
            </div>
            <div style={{ marginTop: "2px", fontFamily: "var(--font-body)" }}>
              Checked in: <strong>{item.checkedInInitials.join(", ")}</strong>
            </div>
          </div>
        )}

        {/* The 40px rounded-square button cell */}
        <button
          type="button"
          aria-label={cellAriaLabel}
          onMouseEnter={() => isPastOrToday && setActiveTooltipDay(item.day)}
          onMouseLeave={() => setActiveTooltipDay(null)}
          onFocus={() => isPastOrToday && setActiveTooltipDay(item.day)}
          onBlur={() => setActiveTooltipDay(null)}
          onClick={() => {
            if (isAtRisk) {
              handleRescue();
            } else if (isPastOrToday) {
              setActiveTooltipDay((prev) => (prev === item.day ? null : item.day));
            }
          }}
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "8px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2px",
            cursor: isPastOrToday ? "pointer" : "default",
            position: "relative",
            backgroundColor: isCompleted
              ? "var(--forest)"
              : isToday
              ? "var(--butter)"
              : "var(--cream)",
            color: isCompleted
              ? "var(--cream)"
              : isAtRisk
              ? "var(--at-risk)"
              : "var(--forest-ink)",
            border: isCompleted
              ? "1.5px solid var(--forest)"
              : isAtRisk
              ? "2px dashed var(--at-risk)"
              : isToday
              ? "2px solid var(--forest)"
              : "1px solid var(--line)",
            boxShadow: isToday ? "0 0 0 3px var(--butter)" : "none",
            transition: "transform 200ms ease-out, opacity 200ms ease-out"
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              fontWeight: 600,
              lineHeight: 1
            }}
          >
            {item.day}
          </span>

          {isCompleted && (
            <Check
              size={11}
              strokeWidth={2.5}
              aria-hidden="true"
              style={{ marginTop: "2px", color: "var(--cream)" }}
            />
          )}

          {isAtRisk && (
            <span
              aria-hidden="true"
              style={{
                width: "5px",
                height: "5px",
                borderRadius: "999px",
                backgroundColor: "var(--at-risk)",
                marginTop: "3px"
              }}
            />
          )}

          {isToday && (
            <span
              aria-hidden="true"
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "999px",
                backgroundColor: "var(--forest-ink)",
                marginTop: "3px"
              }}
            />
          )}
        </button>

        {/* Handwritten "Keep going!" + curved arrow pointing to Day 23 TODAY */}
        {isToday && (
          <div
            style={{
              position: "absolute",
              top: "calc(100% + 6px)",
              left: isMobileSlice ? "auto" : "50%",
              right: isMobileSlice ? "0" : "auto",
              transform: isMobileSlice ? "none" : "translateX(-40%)",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              whiteSpace: "nowrap",
              pointerEvents: "none",
              zIndex: 10
            }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 32 28"
              fill="none"
              style={{ width: "26px", height: "22px", flexShrink: 0 }}
            >
              <path
                d="M26 24C14 22 8 14 10 4M10 4L4 10M10 4L16 9"
                stroke="#1F4A38"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span
              className="gp-hand"
              style={{
                fontSize: "1.5rem",
                color: "var(--forest)",
                transform: "rotate(-2deg)"
              }}
            >
              Keep going!
            </span>
          </div>
        )}
      </div>
    );
  };

  const mobileDays = days.slice(16, 30); // Last 14 days (Days 17 to 30)

  return (
    <section
      aria-label="Shared Team Streak Ribbon Demo"
      style={{
        borderTop: "1px solid var(--line)",
        borderBottom: "1px solid var(--line)",
        backgroundColor: "var(--cream)",
        paddingTop: "28px",
        paddingBottom: "52px"
      }}
    >
      <div className="gp-container">
        {/* Top mono header bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "48px"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
            <span className="gp-mono" style={{ color: "var(--forest)" }}>
              SHARED TEAM STREAK
            </span>
            <span
              style={{
                fontSize: "0.875rem",
                color: "var(--forest-ink)"
              }}
            >
              {rescued
                ? "Pod Rescue Token used on Day 19 — 23-day shared streak intact."
                : "GoalPod flags Day 19 at risk so a teammate can deploy a Rescue Token to save the streak."}
            </span>
          </div>

          <span
            className="gp-mono"
            style={{
              color: "var(--forest-ink)",
              backgroundColor: "var(--cream-2)",
              border: "1px solid var(--line)",
              padding: "3px 10px",
              borderRadius: "999px"
            }}
          >
            DEMO DATA
          </span>
        </div>

        {/* Desktop 30-cell ribbon */}
        <div className="gp-ribbon-desktop">
          {days.map((item, idx) => renderCell(item, idx, false))}
        </div>

        {/* Mobile 14-cell ribbon (2 rows of 7) */}
        <div className="gp-ribbon-mobile">
          {mobileDays.map((item, idx) => renderCell(item, idx, true))}
        </div>

        {/* Live status line (aria-live="polite") */}
        <div
          aria-live="polite"
          style={{
            marginTop: "42px",
            paddingTop: "16px",
            borderTop: "1px solid var(--line)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <span
              style={{
                display: "inline-block",
                width: "8px",
                height: "8px",
                borderRadius: "999px",
                backgroundColor: rescued ? "var(--sage)" : "var(--at-risk)"
              }}
              aria-hidden="true"
            />
            <span style={{ fontSize: "0.9375rem", fontWeight: 500, color: "var(--forest-ink)" }}>
              {rescued
                ? "Streak saved. Day 23 continues. (1 of 3 Pod Rescue Tokens used · Demo)"
                : "Day 19 is at risk because RK missed check-in. Click 'Rescue' on Day 19 to deploy a Pod Rescue Token."}
            </span>
          </div>

          {rescued && (
            <button
              type="button"
              onClick={() => {
                setRescued(false);
                setDays(INITIAL_RIBBON_DAYS);
              }}
              className="gp-mono"
              style={{
                background: "transparent",
                border: "1px solid var(--line)",
                borderRadius: "999px",
                padding: "6px 12px",
                color: "var(--forest-ink)",
                cursor: "pointer",
                minHeight: "36px"
              }}
            >
              Reset demo
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
