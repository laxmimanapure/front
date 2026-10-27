import React from "react";
import { ArrowLeft, Check } from "lucide-react";
import "../../styles/gp-tokens.css";

export interface AuthShellProps {
  children: React.ReactNode;
  onNavigateHome: () => void;
}

export default function AuthShell({ children, onNavigateHome }: AuthShellProps) {
  // 30 days demo streak grid for desktop story panel (10 columns x 3 rows)
  const desktopDays = Array.from({ length: 30 }, (_, i) => i + 1);

  // 7 days slim strip for mobile / tablet (<1024px)
  const mobileDays = [17, 18, 19, 20, 21, 22, 23];

  return (
    <div className="gp-auth min-h-screen w-full flex flex-col lg:grid lg:grid-cols-12 relative overflow-x-hidden">
      {/* ========================================================= */}
      {/* LEFT COLUMN: Form Side (Cols 1-5 on Desktop)             */}
      {/* ========================================================= */}
      <main
        className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-10 lg:p-12 xl:p-16 min-h-screen"
        style={{ backgroundColor: "var(--cream)" }}
      >
        {/* Top Bar: Wordmark + Back to Home */}
        <header className="flex items-center justify-between w-full max-w-[420px] mx-auto lg:mx-0">
          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-1 text-left bg-transparent border-none p-0 cursor-pointer group"
            aria-label="GoalPod - Return to homepage"
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "1.75rem",
                letterSpacing: "-0.03em",
                color: "var(--forest)",
                lineHeight: 1
              }}
            >
              GoalPod
            </span>
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "999px",
                backgroundColor: "var(--butter)",
                display: "inline-block",
                marginBottom: "4px"
              }}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer transition-colors"
            style={{
              color: "var(--forest-ink)",
              opacity: 0.75,
              background: "transparent",
              border: "none",
              padding: "4px 8px"
            }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to home</span>
          </button>
        </header>

        {/* Mobile / Tablet Decorative 7-Day Ribbon (Hidden on >=1024px) */}
        <div
          className="block lg:hidden w-full max-w-[420px] mx-auto mt-6"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between mb-2">
            <span
              className="gp-mono"
              style={{ fontSize: "0.625rem", color: "var(--forest-ink)", opacity: 0.8 }}
            >
              TEAM STREAK · DAY 23
            </span>
            <span
              className="gp-mono"
              style={{
                fontSize: "0.625rem",
                color: "var(--forest-ink)",
                backgroundColor: "var(--butter)",
                padding: "1px 6px",
                borderRadius: "999px"
              }}
            >
              DEMO
            </span>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {mobileDays.map((d) => {
              const isToday = d === 23;
              return (
                <div
                  key={`m-day-${d}`}
                  style={{
                    height: "32px",
                    borderRadius: "6px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: isToday ? "var(--butter)" : "var(--forest-light)",
                    border: isToday ? "1.5px solid var(--forest)" : "1px solid var(--forest)",
                    color: isToday ? "var(--forest-ink)" : "var(--cream)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.6875rem",
                    fontWeight: 700
                  }}
                >
                  {isToday ? "23" : <Check size={12} strokeWidth={2.5} color="var(--cream)" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Center: Form Container */}
        <div className="w-full max-w-[420px] mx-auto my-auto py-8">
          {children}
        </div>

        {/* Bottom: Subtle Mono Footer Line */}
        <footer className="w-full max-w-[420px] mx-auto lg:mx-0 pt-4 border-t border-[var(--line)]">
          <p
            className="gp-mono"
            style={{
              margin: 0,
              fontSize: "0.6875rem",
              color: "var(--forest-ink)",
              opacity: 0.65
            }}
          >
            BIG GOALS. BETTER TOGETHER.
          </p>
        </footer>
      </main>

      {/* ========================================================= */}
      {/* RIGHT COLUMN: Story Panel (Cols 6-12 on Desktop, >= 1024px)*/}
      {/* ========================================================= */}
      <aside
        className="hidden lg:flex lg:col-span-7 sticky top-0 h-screen flex-col justify-between p-12 xl:p-16 relative overflow-hidden"
        style={{
          backgroundColor: "var(--forest)",
          color: "var(--cream)",
          borderTopLeftRadius: "32px",
          borderBottomLeftRadius: "32px"
        }}
        aria-hidden="true"
      >
        {/* Decorative flat organic shapes (no blur, no gradients, no photos) */}
        {/* 1. Flat Butter Half-Circle / Blob at top right */}
        <div
          style={{
            position: "absolute",
            top: "-40px",
            right: "-40px",
            width: "220px",
            height: "220px",
            borderRadius: "50%",
            backgroundColor: "var(--butter)",
            opacity: 0.9,
            pointerEvents: "none"
          }}
        />

        {/* 2. Flat Sage Organic Blob at bottom right */}
        <div
          style={{
            position: "absolute",
            bottom: "-60px",
            right: "-20px",
            width: "260px",
            height: "260px",
            borderRadius: "45% 55% 60% 40% / 50% 60% 40% 50%",
            backgroundColor: "var(--sage)",
            opacity: 0.75,
            pointerEvents: "none"
          }}
        />

        {/* 3. Flat Cream-2 subtle pill accent */}
        <div
          style={{
            position: "absolute",
            top: "45%",
            right: "-70px",
            width: "160px",
            height: "80px",
            borderRadius: "999px",
            backgroundColor: "var(--cream-2)",
            opacity: 0.15,
            transform: "rotate(-25deg)",
            pointerEvents: "none"
          }}
        />

        {/* Top Story Block */}
        <div style={{ position: "relative", zIndex: 10 }}>
          <div className="flex items-center justify-between mb-4">
            <span
              className="gp-mono"
              style={{
                fontSize: "0.75rem",
                color: "var(--butter)",
                letterSpacing: "0.1em"
              }}
            >
              TEAM STREAK · DEMO
            </span>
            <span
              className="gp-mono"
              style={{
                fontSize: "0.625rem",
                color: "var(--cream)",
                border: "1px solid rgba(244, 240, 228, 0.4)",
                padding: "2px 8px",
                borderRadius: "999px"
              }}
            >
              DEMO DATA
            </span>
          </div>

          {/* Large DAY 23 with Butter Underline */}
          <div style={{ position: "relative", display: "inline-block", marginBottom: "32px" }}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "clamp(3.5rem, 5vw, 5rem)",
                color: "var(--cream)",
                lineHeight: 0.95,
                margin: 0
              }}
            >
              DAY 23
            </h2>

            {/* Hand-drawn Butter Underline */}
            <svg
              width="180"
              height="12"
              viewBox="0 0 180 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ position: "absolute", bottom: "-10px", left: 0 }}
            >
              <path
                d="M3 8C45 3.5 120 2 177 7"
                stroke="var(--butter)"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* 30-Cell Streak Ribbon (10 columns x 3 rows) */}
          <div
            style={{
              position: "relative",
              padding: "20px",
              backgroundColor: "rgba(18, 37, 28, 0.4)",
              border: "1px solid rgba(244, 240, 228, 0.2)",
              borderRadius: "16px",
              backdropFilter: "none",
              maxWidth: "540px"
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(10, 1fr)",
                gap: "8px"
              }}
            >
              {desktopDays.map((day) => {
                const isPast = day <= 22;
                const isToday = day === 23;

                if (isPast) {
                  return (
                    <div
                      key={`d-${day}`}
                      title={`Day ${day} · Completed`}
                      style={{
                        height: "36px",
                        borderRadius: "8px",
                        backgroundColor: "var(--forest-light)",
                        border: "1px solid var(--butter)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}
                    >
                      <Check size={14} strokeWidth={2.75} color="var(--cream)" />
                    </div>
                  );
                }

                if (isToday) {
                  return (
                    <div
                      key={`d-${day}`}
                      title="Day 23 · Today"
                      style={{
                        height: "36px",
                        borderRadius: "8px",
                        backgroundColor: "var(--butter)",
                        border: "2px solid var(--cream)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: "var(--font-mono)",
                        fontWeight: 800,
                        fontSize: "0.875rem",
                        color: "var(--forest-ink)",
                        boxShadow: "0 0 0 2px var(--butter)"
                      }}
                    >
                      23
                    </div>
                  );
                }

                // Days 24-30: Upcoming, outlined only
                return (
                  <div
                    key={`d-${day}`}
                    title={`Day ${day} · Upcoming`}
                    style={{
                      height: "36px",
                      borderRadius: "8px",
                      backgroundColor: "transparent",
                      border: "1.5px dashed rgba(244, 240, 228, 0.35)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.6875rem",
                      color: "rgba(244, 240, 228, 0.5)"
                    }}
                  >
                    {day}
                  </div>
                );
              })}
            </div>

            {/* Handwritten Note "Keep going!" with curved arrow pointing to Day 23 */}
            <div
              style={{
                position: "absolute",
                top: "135px",
                right: "45px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                transform: "rotate(-4deg)"
              }}
            >
              <svg
                width="42"
                height="32"
                viewBox="0 0 42 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M38 28C28 16 16 6 4 10M4 10L12 4M4 10L10 18"
                  stroke="var(--butter)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="gp-hand"
                style={{
                  color: "var(--butter)",
                  fontSize: "1.625rem",
                  lineHeight: 1
                }}
              >
                Keep going!
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Story Statement */}
        <div style={{ position: "relative", zIndex: 10, maxWidth: "480px" }}>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "clamp(2rem, 3.2vw, 3rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "var(--cream)",
              margin: 0
            }}
          >
            Big goals. Better together
            <span style={{ color: "var(--butter)" }}>.</span>
          </p>

          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1rem",
              lineHeight: 1.5,
              color: "var(--cream)",
              opacity: 0.85,
              marginTop: "12px",
              marginBottom: 0
            }}
          >
            Turn ambitions into daily collective habits. AI plans the tasks, shared streaks
            keep your squad showing up, and nothing quietly stalls.
          </p>
        </div>
      </aside>
    </div>
  );
}
