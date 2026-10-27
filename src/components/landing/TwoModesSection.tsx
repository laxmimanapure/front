import { CheckCircle2, AlertTriangle, Clock } from "lucide-react";
import { DEMO_WEEKLY_BARS, DEMO_HEALTH_FACTORS, DEMO_FRIENDS_POD } from "./demo-data";

export default function TwoModesSection() {
  return (
    <section
      id="two-modes"
      aria-labelledby="gp-two-modes-heading"
      className="gp-section"
      style={{
        backgroundColor: "var(--cream)",
        borderBottom: "1px solid var(--line)"
      }}
    >
      <div className="gp-container">
        <div style={{ maxWidth: "780px", marginBottom: "64px" }}>
          <p className="gp-mono" style={{ color: "var(--forest)", marginBottom: "16px" }}>
            GOAL &amp; PROJECT MODES
          </p>
          <h2 id="gp-two-modes-heading" className="gp-h2">
            Collaborative Pod goals. Or structured team projects.
          </h2>
        </div>

        {/* Two-column split divided by a single hairline (no cards) */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2"
          style={{
            borderTop: "1px solid var(--line)"
          }}
        >
          {/* Left Column: GOAL MODE */}
          <div
            style={{
              paddingTop: "40px",
              paddingBottom: "40px"
            }}
            className="lg:pr-12 border-b lg:border-b-0 border-[var(--line)]"
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "16px"
              }}
            >
              <span className="gp-mono" style={{ color: "var(--forest)" }}>
                01 · GOAL MODE
              </span>
              <span className="gp-mono" style={{ color: "var(--forest-ink)" }}>
                SHARED POD GOALS &amp; ACCOUNTABILITY
              </span>
            </div>

            <h3 className="gp-h3" style={{ marginBottom: "16px" }}>
              Collective habits that build unstoppable team momentum.
            </h3>

            <p className="gp-body" style={{ marginBottom: "32px" }}>
              Form a Pod with friends or teammates for shared gym, coding, or reading targets.
              Track daily check-ins, defend a shared streak with Rescue Tokens, and
              celebrate collective consistency without spreadsheet chaos.
            </p>

            {/* Visual Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: "12px",
                borderBottom: "1px solid var(--line)",
                marginBottom: "20px"
              }}
            >
              <span className="gp-mono" style={{ color: "var(--forest-ink)" }}>
                {DEMO_FRIENDS_POD.name} · {DEMO_FRIENDS_POD.category}
              </span>
              <span className="gp-mono" style={{ color: "var(--forest)" }}>
                DEMO DATA
              </span>
            </div>

            {/* 4 Compact Summary Pills */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
                gap: "8px",
                marginBottom: "18px"
              }}
            >
              <div style={{ padding: "8px 10px", backgroundColor: "var(--cream-2)", borderRadius: "8px", border: "1px solid var(--line)" }}>
                <span className="gp-mono" style={{ fontSize: "0.625rem", color: "var(--forest-ink)", display: "block" }}>🔥 STREAK</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1rem", color: "var(--forest)" }}>{DEMO_FRIENDS_POD.sharedStreak}</span>
              </div>
              <div style={{ padding: "8px 10px", backgroundColor: "var(--cream-2)", borderRadius: "8px", border: "1px solid var(--line)" }}>
                <span className="gp-mono" style={{ fontSize: "0.625rem", color: "var(--forest-ink)", display: "block" }}>🌱 CONSISTENCY</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1rem", color: "var(--forest)" }}>{DEMO_FRIENDS_POD.consistency}</span>
              </div>
              <div style={{ padding: "8px 10px", backgroundColor: "var(--cream-2)", borderRadius: "8px", border: "1px solid var(--line)" }}>
                <span className="gp-mono" style={{ fontSize: "0.625rem", color: "var(--forest-ink)", display: "block" }}>🛟 RESCUE</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1rem", color: "var(--forest)" }}>{DEMO_FRIENDS_POD.rescueTokens}</span>
              </div>
              <div style={{ padding: "8px 10px", backgroundColor: "var(--cream-2)", borderRadius: "8px", border: "1px solid var(--line)" }}>
                <span className="gp-mono" style={{ fontSize: "0.625rem", color: "var(--forest-ink)", display: "block" }}>💚 HEALTH</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1rem", color: "var(--forest)" }}>{DEMO_FRIENDS_POD.podHealth}</span>
              </div>
            </div>

            {/* Accessible Inline-SVG Weekly Bar Chart */}
            <svg
              viewBox="0 0 420 120"
              width="100%"
              height="120"
              role="img"
              aria-labelledby="gp-goal-chart-title gp-goal-chart-desc"
              style={{ display: "block", overflow: "visible" }}
            >
              <title id="gp-goal-chart-title">
                Goal Mode Pod Weekly Check-In Bar Chart (Demo Data)
              </title>
              <desc id="gp-goal-chart-desc">
                Seven-day bar chart from Monday to Sunday showing collective Pod goal check-ins
                between Alex and Sam.
              </desc>

              {/* Baseline hairline */}
              <line x1="0" y1="92" x2="420" y2="92" stroke="#D9D2BF" strokeWidth="1" />

              {DEMO_WEEKLY_BARS.map((bar, idx) => {
                const maxBarHeight = 72;
                const barHeight = Math.round((bar.completedCount / bar.totalCount) * maxBarHeight);
                const barWidth = 38;
                const slotWidth = 420 / 7;
                const x = idx * slotWidth + (slotWidth - barWidth) / 2;
                const y = 92 - barHeight;

                return (
                  <g key={bar.day}>
                    {bar.isToday && (
                      <text
                        x={x + barWidth / 2}
                        y={y - 6}
                        textAnchor="middle"
                        fontSize="9"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight="600"
                        fill="#1F4A38"
                      >
                        TODAY
                      </text>
                    )}
                    <rect
                      x={x}
                      y={y}
                      width={barWidth}
                      height={barHeight}
                      rx="6"
                      fill={bar.isToday ? "#F2C230" : "rgba(31, 74, 56, 0.2)"}
                      stroke={bar.isToday ? "#1F4A38" : "none"}
                      strokeWidth={bar.isToday ? "1.5" : "0"}
                    />
                    <text
                      x={x + barWidth / 2}
                      y="110"
                      textAnchor="middle"
                      fontSize="11"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight={bar.isToday ? "600" : "500"}
                      fill="#12251C"
                    >
                      {bar.day}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Pod Member Check-in Pill Strip */}
            <div
              style={{
                marginTop: "16px",
                paddingTop: "14px",
                borderTop: "1px solid var(--line)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "8px"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                <span className="gp-mono" style={{ fontSize: "0.6875rem", color: "var(--forest-ink)" }}>
                  FRIENDS:
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    backgroundColor: "var(--cream-2)",
                    border: "1px solid var(--line)",
                    padding: "2px 8px",
                    borderRadius: "999px",
                    fontSize: "0.6875rem",
                    color: "var(--forest-ink)"
                  }}
                >
                  <CheckCircle2 size={11} strokeWidth={2} color="var(--sage)" aria-hidden="true" />
                  <span>Alex (Gym ✓)</span>
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    backgroundColor: "var(--cream-2)",
                    border: "1px solid var(--line)",
                    padding: "2px 8px",
                    borderRadius: "999px",
                    fontSize: "0.6875rem",
                    color: "var(--forest-ink)"
                  }}
                >
                  <Clock size={11} strokeWidth={2} color="var(--stalled)" aria-hidden="true" />
                  <span>Sam (Check-in pending)</span>
                </span>
              </div>
              <span className="gp-mono" style={{ fontSize: "0.6875rem", color: "var(--forest)" }}>
                MAIN GOAL: 30-DAY FITNESS
              </span>
            </div>
          </div>

          {/* Right Column: PROJECT MODE */}
          <div
            style={{
              paddingTop: "40px",
              paddingBottom: "40px"
            }}
            className="lg:pl-12 lg:border-l lg:border-[var(--line)]"
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "16px"
              }}
            >
              <span className="gp-mono" style={{ color: "var(--forest)" }}>
                02 · PROJECT MODE
              </span>
              <span className="gp-mono" style={{ color: "var(--forest-ink)" }}>
                TEAM SPRINTS &amp; TASK EXECUTION
              </span>
            </div>

            <h3 className="gp-h3" style={{ marginBottom: "16px" }}>
              Structured sprint execution for multi-member deliverables.
            </h3>

            <p className="gp-body" style={{ marginBottom: "32px" }}>
              Break down capstone or team projects with AI task assignment, coordinate across a
              shared board, and spot stalled tasks early. A live Project Health Score keeps
              everyone honest about sprint progress.
            </p>

            {/* Visual Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: "12px",
                borderBottom: "1px solid var(--line)",
                marginBottom: "16px"
              }}
            >
              <span className="gp-mono" style={{ color: "var(--forest-ink)" }}>
                PROJECT HEALTH SCORE · 86 / 100
              </span>
              <span className="gp-mono" style={{ color: "var(--forest)" }}>
                DEMO DATA
              </span>
            </div>

            {/* Overall Health Score Bar */}
            <div
              style={{
                height: "12px",
                width: "100%",
                backgroundColor: "var(--cream-2)",
                border: "1px solid var(--line)",
                borderRadius: "999px",
                overflow: "hidden",
                marginBottom: "20px"
              }}
              role="img"
              aria-label="Project Health Score bar at 86 out of 100 (Healthy, Demo Data)"
            >
              <div
                style={{
                  width: "86%",
                  height: "100%",
                  backgroundColor: "var(--sage)"
                }}
              />
            </div>

            {/* 3 Labelled Factors */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {DEMO_HEALTH_FACTORS.map((factor) => (
                <div
                  key={factor.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                    paddingBottom: "10px",
                    borderBottom: "1px solid var(--line)"
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: "0.9375rem",
                        fontWeight: 600,
                        color: "var(--forest-ink)"
                      }}
                    >
                      {factor.label}
                    </div>
                    <div className="gp-mono" style={{ fontSize: "0.6875rem", color: "var(--forest-ink)" }}>
                      {factor.valueLabel}
                    </div>
                  </div>

                  <span
                    className="gp-mono"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      fontSize: "0.6875rem",
                      color: factor.tone === "healthy" ? "var(--forest)" : "var(--stalled)",
                      fontWeight: 600
                    }}
                  >
                    {factor.tone === "healthy" ? (
                      <CheckCircle2 size={14} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <AlertTriangle size={14} strokeWidth={1.75} aria-hidden="true" />
                    )}
                    {factor.statusLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
