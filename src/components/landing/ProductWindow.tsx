import { useState, useRef } from "react";
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  Flame,
  Check,
  Sparkles
} from "lucide-react";
import {
  DEMO_FRIENDS_POD,
  DEMO_CLEAN_PROJECT
} from "./demo-data";
import type { ScrollDemoStepId } from "./demo-data";

export interface ProductWindowProps {
  initialMode?: "goal" | "project";
  focusedStep?: ScrollDemoStepId;
  compactMobile?: boolean;
  idPrefix?: string;
}

export default function ProductWindow({
  initialMode = "goal",
  focusedStep,
  compactMobile = false,
  idPrefix = "hero-pw"
}: ProductWindowProps) {
  const [mode, setMode] = useState<"goal" | "project">(initialMode);
  const [isFading, setIsFading] = useState(false);
  const [samCheckedIn, setSamCheckedIn] = useState(false);
  const goalTabRef = useRef<HTMLButtonElement>(null);
  const projectTabRef = useRef<HTMLButtonElement>(null);

  // If controlled by scroll demo, always show project mode
  const activeMode = focusedStep ? "project" : mode;

  const switchMode = (nextMode: "goal" | "project") => {
    if (nextMode === mode || focusedStep) return;
    setIsFading(true);
    setTimeout(() => {
      setMode(nextMode);
      setIsFading(false);
    }, 100);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (focusedStep) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = mode === "project" ? "goal" : "project";
      switchMode(next);
      if (next === "goal") {
        goalTabRef.current?.focus();
      } else {
        projectTabRef.current?.focus();
      }
    } else if (e.key === "Home") {
      e.preventDefault();
      switchMode("goal");
      goalTabRef.current?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      switchMode("project");
      projectTabRef.current?.focus();
    }
  };

  return (
    <div
      className="gp-product-window"
      aria-label={
        focusedStep
          ? `GoalPod Project Mode preview — ${focusedStep}`
          : "GoalPod interactive product preview (Demo Data)"
      }
    >
      {/* Window Chrome Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
          padding: "14px 20px",
          backgroundColor: "var(--cream-2)",
          borderBottom: "1px solid var(--line)"
        }}
      >
        {/* Left: Three neutral window dots + Workspace title */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }} aria-hidden="true">
            <span
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                backgroundColor: "var(--line)",
                border: "1px solid var(--forest)"
              }}
            />
            <span
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                backgroundColor: "var(--line)",
                border: "1px solid var(--forest)"
              }}
            />
            <span
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                backgroundColor: "var(--line)",
                border: "1px solid var(--forest)"
              }}
            />
          </div>

          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "0.9375rem",
              color: "var(--forest)",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis"
            }}
          >
            {activeMode === "project"
              ? "Distributed Systems Capstone · Sprint 2 of 4"
              : `${DEMO_FRIENDS_POD.name} · ${DEMO_FRIENDS_POD.members.length} Friends`}
          </span>
        </div>

        {/* Right: Segmented control (Goal Mode | Project Mode) + DEMO DATA badge */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          {!focusedStep ? (
            <div
              role="tablist"
              aria-label="Workspace mode preview"
              onKeyDown={handleTabKeyDown}
              style={{
                display: "inline-flex",
                backgroundColor: "var(--cream)",
                border: "1px solid var(--line)",
                borderRadius: "999px",
                padding: "3px"
              }}
            >
              <button
                ref={goalTabRef}
                id={`${idPrefix}-tab-goal`}
                role="tab"
                type="button"
                aria-selected={activeMode === "goal"}
                aria-controls={`${idPrefix}-panel-goal`}
                tabIndex={activeMode === "goal" ? 0 : -1}
                onClick={() => switchMode("goal")}
                style={{
                  minHeight: "34px",
                  padding: "4px 14px",
                  borderRadius: "999px",
                  border: "none",
                  backgroundColor:
                    activeMode === "goal" ? "var(--forest)" : "transparent",
                  color:
                    activeMode === "goal" ? "var(--cream)" : "var(--forest-ink)",
                  fontFamily: "var(--font-body)",
                  fontWeight: 600,
                  fontSize: "0.8125rem",
                  cursor: "pointer",
                  transition: "opacity 200ms ease-out"
                }}
              >
                Goal Mode
              </button>
              <button
                ref={projectTabRef}
                id={`${idPrefix}-tab-project`}
                role="tab"
                type="button"
                aria-selected={activeMode === "project"}
                aria-controls={`${idPrefix}-panel-project`}
                tabIndex={activeMode === "project" ? 0 : -1}
                onClick={() => switchMode("project")}
                style={{
                  minHeight: "34px",
                  padding: "4px 14px",
                  borderRadius: "999px",
                  border: "none",
                  backgroundColor:
                    activeMode === "project" ? "var(--forest)" : "transparent",
                  color:
                    activeMode === "project" ? "var(--cream)" : "var(--forest-ink)",
                  fontFamily: "var(--font-body)",
                  fontWeight: 600,
                  fontSize: "0.8125rem",
                  cursor: "pointer",
                  transition: "opacity 200ms ease-out"
                }}
              >
                Project Mode
              </button>
            </div>
          ) : (
            <span
              className="gp-mono"
              style={{
                backgroundColor: "var(--forest)",
                color: "var(--cream)",
                padding: "3px 10px",
                borderRadius: "999px",
                fontSize: "0.6875rem"
              }}
            >
              PROJECT MODE
            </span>
          )}

          <span
            className="gp-mono"
            style={{
              backgroundColor: "var(--cream)",
              border: "1px solid var(--line)",
              color: "var(--forest-ink)",
              padding: "3px 10px",
              borderRadius: "999px",
              fontSize: "0.6875rem"
            }}
          >
            DEMO DATA
          </span>
        </div>
      </div>

      {/* Shared Layout Skeleton Summary Bar */}
      <div
        aria-live="polite"
        style={{
          opacity: isFading ? 0 : 1,
          transition: "opacity 200ms ease-out"
        }}
      >
        {activeMode === "project" ? (
          <div
            id={`${idPrefix}-panel-project`}
            role={focusedStep ? "region" : "tabpanel"}
            aria-labelledby={focusedStep ? undefined : `${idPrefix}-tab-project`}
            style={{ padding: "20px 24px 28px" }}
          >
            {/* A. Simple Project Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "12px",
                paddingBottom: "16px",
                borderBottom: "1px solid var(--line)",
                marginBottom: "20px"
              }}
            >
              <div>
                <span
                  className="gp-mono"
                  style={{
                    display: "block",
                    color: "var(--forest)",
                    fontSize: "0.6875rem",
                    marginBottom: "2px"
                  }}
                >
                  PROJECT WORKSPACE
                </span>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: "1.25rem",
                    color: "var(--forest-ink)",
                    lineHeight: 1.2
                  }}
                >
                  {DEMO_CLEAN_PROJECT.name}
                </div>
                <div
                  style={{
                    fontSize: "0.8125rem",
                    color: "var(--forest-ink)",
                    opacity: 0.85,
                    marginTop: "2px"
                  }}
                >
                  {DEMO_CLEAN_PROJECT.sprint}
                </div>
              </div>

              {/* Subtle Project Mode Tag */}
              <span
                className="gp-mono"
                style={{
                  backgroundColor: "var(--cream-2)",
                  border: "1px solid var(--line)",
                  color: "var(--forest)",
                  padding: "4px 10px",
                  borderRadius: "999px",
                  fontSize: "0.6875rem"
                }}
              >
                PROJECT MODE
              </span>
            </div>

            {/* B. Compact Progress Summary (3 balanced indicators) */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: compactMobile
                  ? "1fr"
                  : "repeat(3, 1fr)",
                gap: "12px",
                marginBottom: "20px"
              }}
            >
              {/* 1. Project Health */}
              <div
                style={{
                  padding: "12px 14px",
                  backgroundColor: focusedStep === "health-score" ? "var(--cream-2)" : "var(--cream)",
                  border: focusedStep === "health-score" ? "1.5px solid var(--forest)" : "1px solid var(--line)",
                  borderRadius: "10px",
                  transition: "all 200ms ease-out"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "4px" }}>
                  <span className="gp-mono" style={{ fontSize: "0.6875rem", color: "var(--forest-ink)" }}>
                    PROJECT HEALTH
                  </span>
                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "999px",
                      backgroundColor: "var(--sage)"
                    }}
                    aria-hidden="true"
                  />
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: "1.125rem",
                    color: "var(--forest)",
                    lineHeight: 1.2
                  }}
                >
                  {DEMO_CLEAN_PROJECT.summary.healthLabel}
                </div>
                <div
                  style={{
                    marginTop: "6px",
                    height: "4px",
                    width: "100%",
                    backgroundColor: "var(--cream-2)",
                    borderRadius: "999px",
                    overflow: "hidden"
                  }}
                  aria-hidden="true"
                >
                  <div style={{ width: "86%", height: "100%", backgroundColor: "var(--sage)" }} />
                </div>
              </div>

              {/* 2. Sprint Progress */}
              <div
                style={{
                  padding: "12px 14px",
                  backgroundColor: "var(--cream)",
                  border: "1px solid var(--line)",
                  borderRadius: "10px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "4px" }}>
                  <span className="gp-mono" style={{ fontSize: "0.6875rem", color: "var(--forest-ink)" }}>
                    SPRINT PROGRESS
                  </span>
                  <Clock size={12} strokeWidth={2} color="var(--forest)" aria-hidden="true" />
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: "1.125rem",
                    color: "var(--forest)",
                    lineHeight: 1.2
                  }}
                >
                  {DEMO_CLEAN_PROJECT.summary.sprintProgress}
                </div>
                <div
                  style={{
                    marginTop: "6px",
                    height: "4px",
                    width: "100%",
                    backgroundColor: "var(--cream-2)",
                    borderRadius: "999px",
                    overflow: "hidden"
                  }}
                  aria-hidden="true"
                >
                  <div style={{ width: "75%", height: "100%", backgroundColor: "var(--forest)" }} />
                </div>
              </div>

              {/* 3. Team Streak */}
              <div
                style={{
                  padding: "12px 14px",
                  backgroundColor:
                    focusedStep === "shared-streak" || focusedStep === "streak-rescue"
                      ? "var(--cream-2)"
                      : "var(--cream)",
                  border:
                    focusedStep === "shared-streak" || focusedStep === "streak-rescue"
                      ? "1.5px solid var(--forest)"
                      : "1px solid var(--line)",
                  borderRadius: "10px",
                  transition: "all 200ms ease-out"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "4px" }}>
                  <span className="gp-mono" style={{ fontSize: "0.6875rem", color: "var(--forest-ink)" }}>
                    TEAM STREAK
                  </span>
                  <Flame size={13} strokeWidth={1.75} color="var(--forest)" aria-hidden="true" />
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: "1.125rem",
                    color: "var(--forest)",
                    lineHeight: 1.2
                  }}
                >
                  {DEMO_CLEAN_PROJECT.summary.teamStreak}
                </div>
                <div
                  style={{
                    fontSize: "0.6875rem",
                    color: focusedStep === "streak-rescue" ? "var(--forest)" : "var(--forest-ink)",
                    opacity: 0.85,
                    marginTop: "4px"
                  }}
                >
                  {focusedStep === "streak-rescue" ? "Rescue Token active (2 left)" : "4 of 4 active this week"}
                </div>
              </div>
            </div>

            {/* D. AI Task Assignment as ONE Meaningful, Tasteful Insight */}
            <div
              style={{
                padding: "12px 16px",
                backgroundColor: "var(--cream-2)",
                border: focusedStep === "ai-assignment" ? "1.5px solid var(--forest)" : "1px solid var(--line)",
                borderRadius: "10px",
                marginBottom: "20px",
                display: "flex",
                alignItems: "flex-start",
                gap: "10px",
                transition: "all 200ms ease-out"
              }}
            >
              <Sparkles
                size={16}
                strokeWidth={2}
                color="var(--forest)"
                style={{ marginTop: "2px", flexShrink: 0 }}
                aria-hidden="true"
              />
              <div style={{ minWidth: 0, flex: 1 }}>
                <span
                  className="gp-mono"
                  style={{
                    display: "inline-block",
                    fontSize: "0.625rem",
                    color: "var(--forest)",
                    fontWeight: 700,
                    marginBottom: "2px"
                  }}
                >
                  {DEMO_CLEAN_PROJECT.aiSuggestion.title}
                </span>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    color: "var(--forest-ink)",
                    lineHeight: 1.35
                  }}
                >
                  &ldquo;{DEMO_CLEAN_PROJECT.aiSuggestion.body}&rdquo;
                </p>
              </div>
            </div>

            {/* Task List: 3 Representative Clean Tasks */}
            <div
              style={{
                backgroundColor: "var(--cream)",
                border: "1px solid var(--line)",
                borderRadius: "10px",
                overflow: "hidden"
              }}
            >
              <div
                style={{
                  padding: "10px 16px",
                  borderBottom: "1px solid var(--line)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  backgroundColor: "var(--cream-2)"
                }}
              >
                <span className="gp-mono" style={{ fontSize: "0.6875rem", color: "var(--forest-ink)" }}>
                  TASKS ({DEMO_CLEAN_PROJECT.tasks.length})
                </span>
                <span className="gp-mono" style={{ fontSize: "0.6875rem", color: "var(--forest-ink)" }}>
                  ASSIGNEE · STATUS
                </span>
              </div>

              <div>
                {DEMO_CLEAN_PROJECT.tasks.map((task, idx) => {
                  const isDone = task.status === "Done";
                  const isStalled = task.status === "Needs attention";

                  return (
                    <div
                      key={task.id}
                      style={{
                        padding: "12px 16px",
                        borderBottom: idx < DEMO_CLEAN_PROJECT.tasks.length - 1 ? "1px solid var(--line)" : "none",
                        backgroundColor:
                          focusedStep === "stalled-detection" && isStalled
                            ? "var(--cream-2)"
                            : "var(--cream)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                        flexWrap: "wrap",
                        transition: "background-color 200ms ease"
                      }}
                    >
                      {/* Left: icon + title + optional stalled note */}
                      <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", minWidth: 0, flex: "1 1 200px" }}>
                        {isDone ? (
                          <CheckCircle2
                            size={18}
                            strokeWidth={2}
                            color="var(--sage)"
                            style={{ marginTop: "2px", flexShrink: 0 }}
                            aria-hidden="true"
                          />
                        ) : isStalled ? (
                          <AlertTriangle
                            size={18}
                            strokeWidth={2}
                            color="var(--stalled)"
                            style={{ marginTop: "2px", flexShrink: 0 }}
                            aria-hidden="true"
                          />
                        ) : (
                          <Clock
                            size={18}
                            strokeWidth={2}
                            color="var(--forest)"
                            style={{ marginTop: "2px", flexShrink: 0 }}
                            aria-hidden="true"
                          />
                        )}

                        <div style={{ minWidth: 0 }}>
                          <div
                            style={{
                              fontSize: "0.875rem",
                              fontWeight: 600,
                              color: "var(--forest-ink)",
                              lineHeight: 1.35
                            }}
                          >
                            {task.title}
                          </div>
                          {task.note && (
                            <div
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "4px",
                                marginTop: "3px",
                                fontSize: "0.75rem",
                                color: "var(--stalled)",
                                fontWeight: 500
                              }}
                            >
                              <span>{task.note}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Right: Assignee Avatar + Status Pill */}
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
                        <div
                          title={`Assigned to ${task.assignee}`}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "6px"
                          }}
                        >
                          <div
                            style={{
                              width: "24px",
                              height: "24px",
                              borderRadius: "999px",
                              backgroundColor: "var(--cream-2)",
                              border: "1px solid var(--forest)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "0.625rem",
                              fontWeight: 700,
                              color: "var(--forest)"
                            }}
                          >
                            {task.assigneeInitials}
                          </div>
                          <span style={{ fontSize: "0.8125rem", color: "var(--forest-ink)", fontWeight: 500 }}>
                            {task.assignee}
                          </span>
                        </div>

                        {/* Status badge */}
                        {isDone ? (
                          <span
                            className="gp-mono"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "4px",
                              padding: "2px 8px",
                              borderRadius: "999px",
                              backgroundColor: "var(--sage)",
                              color: "var(--cream)",
                              fontSize: "0.6875rem",
                              fontWeight: 600
                            }}
                          >
                            Done
                          </span>
                        ) : isStalled ? (
                          <span
                            className="gp-mono"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "4px",
                              padding: "2px 8px",
                              borderRadius: "999px",
                              backgroundColor: "var(--cream)",
                              border: "1px solid var(--stalled)",
                              color: "var(--stalled)",
                              fontSize: "0.6875rem",
                              fontWeight: 600
                            }}
                          >
                            Needs attention
                          </span>
                        ) : (
                          <span
                            className="gp-mono"
                            style={{
                              padding: "2px 8px",
                              borderRadius: "999px",
                              border: "1px solid var(--line)",
                              backgroundColor: "var(--cream-2)",
                              color: "var(--forest-ink)",
                              fontSize: "0.6875rem",
                              fontWeight: 600
                            }}
                          >
                            In progress
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* GOAL MODE VIEW: Friendly, motivating, and simple friends accountability dashboard */
          <div
            id={`${idPrefix}-panel-goal`}
            role="tabpanel"
            aria-labelledby={`${idPrefix}-tab-goal`}
            style={{ padding: "20px 24px 28px" }}
          >
            {/* A. Top Pod Header & Members */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "12px",
                paddingBottom: "16px",
                borderBottom: "1px solid var(--line)",
                marginBottom: "20px"
              }}
            >
              <div>
                <span
                  className="gp-mono"
                  style={{
                    display: "block",
                    color: "var(--forest)",
                    fontSize: "0.6875rem",
                    marginBottom: "2px"
                  }}
                >
                  GOAL POD · {DEMO_FRIENDS_POD.category}
                </span>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: "1.25rem",
                    color: "var(--forest-ink)",
                    lineHeight: 1.2
                  }}
                >
                  {DEMO_FRIENDS_POD.name}
                </div>
              </div>

              {/* Member Avatars */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <span className="gp-mono" style={{ fontSize: "0.6875rem", color: "var(--forest-ink)" }}>
                  MEMBERS:
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      backgroundColor: "var(--cream-2)",
                      border: "1px solid var(--line)",
                      borderRadius: "999px",
                      padding: "3px 10px 3px 4px",
                      fontSize: "0.8125rem",
                      fontWeight: 600,
                      color: "var(--forest-ink)"
                    }}
                  >
                    <span
                      style={{
                        width: "22px",
                        height: "22px",
                        borderRadius: "999px",
                        backgroundColor: "var(--forest)",
                        color: "var(--cream)",
                        fontSize: "0.625rem",
                        fontFamily: "var(--font-mono)",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}
                    >
                      AL
                    </span>
                    <span>Alex</span>
                  </div>

                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      backgroundColor: "var(--cream-2)",
                      border: "1px solid var(--line)",
                      borderRadius: "999px",
                      padding: "3px 10px 3px 4px",
                      fontSize: "0.8125rem",
                      fontWeight: 600,
                      color: "var(--forest-ink)"
                    }}
                  >
                    <span
                      style={{
                        width: "22px",
                        height: "22px",
                        borderRadius: "999px",
                        backgroundColor: samCheckedIn ? "var(--forest)" : "var(--butter)",
                        color: samCheckedIn ? "var(--cream)" : "var(--forest-ink)",
                        border: "1px solid var(--forest)",
                        fontSize: "0.625rem",
                        fontFamily: "var(--font-mono)",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}
                    >
                      SM
                    </span>
                    <span>Sam (You)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* A. 4 Compact Summary Indicators (Balanced, easy to scan, not dominating) */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: compactMobile
                  ? "repeat(2, 1fr)"
                  : "repeat(auto-fit, minmax(130px, 1fr))",
                gap: "12px",
                marginBottom: "24px"
              }}
            >
              {/* 1. Shared Streak */}
              <div
                style={{
                  padding: "10px 14px",
                  backgroundColor: "var(--cream)",
                  border: "1px solid var(--line)",
                  borderRadius: "10px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
                  <span style={{ fontSize: "0.9375rem" }} role="img" aria-label="fire">🔥</span>
                  <span className="gp-mono" style={{ fontSize: "0.6875rem", color: "var(--forest-ink)" }}>
                    SHARED STREAK
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: "1.1875rem",
                    color: "var(--forest)",
                    lineHeight: 1
                  }}
                >
                  {DEMO_FRIENDS_POD.sharedStreak}
                </div>
              </div>

              {/* 2. Consistency */}
              <div
                style={{
                  padding: "10px 14px",
                  backgroundColor: "var(--cream)",
                  border: "1px solid var(--line)",
                  borderRadius: "10px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
                  <span style={{ fontSize: "0.9375rem" }} role="img" aria-label="seedling">🌱</span>
                  <span className="gp-mono" style={{ fontSize: "0.6875rem", color: "var(--forest-ink)" }}>
                    CONSISTENCY
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: "1.1875rem",
                    color: "var(--forest)",
                    lineHeight: 1
                  }}
                >
                  {DEMO_FRIENDS_POD.consistency}
                </div>
              </div>

              {/* 3. Rescue Tokens */}
              <div
                style={{
                  padding: "10px 14px",
                  backgroundColor: "var(--cream)",
                  border: "1px solid var(--line)",
                  borderRadius: "10px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
                  <span style={{ fontSize: "0.9375rem" }} role="img" aria-label="lifebuoy">🛟</span>
                  <span className="gp-mono" style={{ fontSize: "0.6875rem", color: "var(--forest-ink)" }}>
                    RESCUE TOKENS
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: "1.1875rem",
                    color: "var(--forest)",
                    lineHeight: 1
                  }}
                >
                  {DEMO_FRIENDS_POD.rescueTokens}
                </div>
              </div>

              {/* 4. Pod Health */}
              <div
                style={{
                  padding: "10px 14px",
                  backgroundColor: "var(--cream)",
                  border: "1px solid var(--line)",
                  borderRadius: "10px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
                  <span style={{ fontSize: "0.9375rem" }} role="img" aria-label="heart">💚</span>
                  <span className="gp-mono" style={{ fontSize: "0.6875rem", color: "var(--forest-ink)" }}>
                    POD HEALTH
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: "1.1875rem",
                    color: "var(--forest)",
                    lineHeight: 1
                  }}
                >
                  {DEMO_FRIENDS_POD.podHealth}
                </div>
              </div>
            </div>

            {/* B. MAIN SHARED GOAL (Visual Hero of Goal Mode) */}
            <div
              style={{
                backgroundColor: "var(--cream-2)",
                border: "1.5px solid var(--forest)",
                borderRadius: "12px",
                padding: "20px 22px",
                marginBottom: "20px"
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginBottom: "14px"
                }}
              >
                <div>
                  <span
                    className="gp-mono"
                    style={{
                      display: "inline-block",
                      backgroundColor: "var(--forest)",
                      color: "var(--cream)",
                      padding: "2px 8px",
                      borderRadius: "999px",
                      fontSize: "0.625rem",
                      marginBottom: "6px"
                    }}
                  >
                    MAIN SHARED GOAL · DAILY
                  </span>
                  <h4
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 800,
                      fontSize: "1.375rem",
                      color: "var(--forest-ink)",
                      margin: "0 0 4px 0",
                      lineHeight: 1.2
                    }}
                  >
                    {DEMO_FRIENDS_POD.mainGoal.title}
                  </h4>
                  <p
                    style={{
                      fontSize: "0.9375rem",
                      color: "var(--forest-ink)",
                      margin: 0
                    }}
                  >
                    Goal: <strong>{DEMO_FRIENDS_POD.mainGoal.description}</strong>
                  </p>
                </div>

                {/* Demonstration Check-in Action Button */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px" }}>
                  <button
                    type="button"
                    onClick={() => setSamCheckedIn((prev) => !prev)}
                    aria-pressed={samCheckedIn}
                    aria-label={
                      samCheckedIn
                        ? "Check-in recorded for Sam. Click to reset."
                        : "Check in for today's goal"
                    }
                    style={{
                      minHeight: "42px",
                      padding: "8px 18px",
                      borderRadius: "999px",
                      border: "1.5px solid var(--forest)",
                      backgroundColor: samCheckedIn ? "var(--forest)" : "var(--butter)",
                      color: samCheckedIn ? "var(--cream)" : "var(--forest-ink)",
                      fontFamily: "var(--font-body)",
                      fontWeight: 700,
                      fontSize: "0.875rem",
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      transition: "all 200ms ease-out"
                    }}
                  >
                    {samCheckedIn ? (
                      <>
                        <Check size={16} strokeWidth={2.5} aria-hidden="true" />
                        <span>Checked in for today ✓</span>
                      </>
                    ) : (
                      <>
                        <Sparkles size={16} strokeWidth={2} aria-hidden="true" />
                        <span>Check in for today</span>
                      </>
                    )}
                  </button>
                  <span
                    style={{
                      fontSize: "0.6875rem",
                      color: "var(--forest-ink)",
                      opacity: 0.75
                    }}
                  >
                    {samCheckedIn ? "(Click to reset demo check-in)" : "(Click to demo daily check-in)"}
                  </span>
                </div>
              </div>

              {/* Progress Summary & Simple Bar */}
              <div style={{ marginBottom: "16px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    color: "var(--forest-ink)",
                    marginBottom: "6px"
                  }}
                >
                  <span aria-live="polite">
                    {samCheckedIn
                      ? "2 of 2 members completed today's goal 🎉"
                      : "1 of 2 members completed today's goal."}
                  </span>
                  <span className="gp-mono" style={{ fontSize: "0.75rem", color: "var(--forest)" }}>
                    {samCheckedIn ? "100% COMPLETE" : "50% COMPLETE"}
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: "8px",
                    backgroundColor: "var(--cream)",
                    borderRadius: "999px",
                    overflow: "hidden",
                    border: "1px solid var(--line)"
                  }}
                  aria-hidden="true"
                >
                  <div
                    style={{
                      width: samCheckedIn ? "100%" : "50%",
                      height: "100%",
                      backgroundColor: "var(--forest)",
                      transition: "width 300ms ease-out"
                    }}
                  />
                </div>
              </div>

              {/* C. Friend Progress & Participation Rows */}
              <div
                style={{
                  paddingTop: "14px",
                  borderTop: "1px solid var(--line)",
                  display: "grid",
                  gridTemplateColumns: compactMobile ? "1fr" : "repeat(2, 1fr)",
                  gap: "12px",
                  marginBottom: "14px"
                }}
              >
                {/* Alex */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "8px 12px",
                    backgroundColor: "var(--cream)",
                    borderRadius: "8px",
                    border: "1px solid var(--line)"
                  }}
                >
                  <span
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "999px",
                      backgroundColor: "var(--forest)",
                      color: "var(--cream)",
                      fontSize: "0.6875rem",
                      fontFamily: "var(--font-mono)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0
                    }}
                  >
                    AL
                  </span>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: "0.875rem", fontWeight: 700, color: "var(--forest-ink)" }}>
                      Alex
                    </div>
                    <div style={{ fontSize: "0.75rem", color: "var(--forest)", display: "flex", alignItems: "center", gap: "4px" }}>
                      <CheckCircle2 size={12} strokeWidth={2} color="var(--sage)" aria-hidden="true" />
                      <span>Today's goal completed ✓</span>
                    </div>
                  </div>
                </div>

                {/* Sam */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "8px 12px",
                    backgroundColor: "var(--cream)",
                    borderRadius: "8px",
                    border: samCheckedIn ? "1.5px solid var(--forest)" : "1px solid var(--line)"
                  }}
                >
                  <span
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "999px",
                      backgroundColor: samCheckedIn ? "var(--forest)" : "var(--butter)",
                      color: samCheckedIn ? "var(--cream)" : "var(--forest-ink)",
                      border: "1px solid var(--forest)",
                      fontSize: "0.6875rem",
                      fontFamily: "var(--font-mono)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0
                    }}
                  >
                    SM
                  </span>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: "0.875rem", fontWeight: 700, color: "var(--forest-ink)" }}>
                      Sam (You)
                    </div>
                    <div
                      style={{
                        fontSize: "0.75rem",
                        color: samCheckedIn ? "var(--forest)" : "var(--stalled)",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px"
                      }}
                    >
                      {samCheckedIn ? (
                        <>
                          <CheckCircle2 size={12} strokeWidth={2} color="var(--sage)" aria-hidden="true" />
                          <span>Today's goal completed ✓</span>
                        </>
                      ) : (
                        <>
                          <Clock size={12} strokeWidth={2} color="var(--stalled)" aria-hidden="true" />
                          <span>Check-in pending</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Motivational Activity Message */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 12px",
                  backgroundColor: "var(--cream)",
                  border: "1px dashed var(--line)",
                  borderRadius: "8px",
                  fontSize: "0.8125rem",
                  color: "var(--forest-ink)"
                }}
              >
                <span role="img" aria-label="sparkles">✨</span>
                <span>
                  {samCheckedIn
                    ? "Both Alex and Sam checked in today! 7-day shared streak preserved."
                    : "Alex checked in today at 7:30 AM: \"Great leg workout done!\" Keep the streak going!"}
                </span>
              </div>
            </div>

            {/* D. ADDITIONAL SHARED GOAL (Secondary, compact) */}
            <div
              style={{
                backgroundColor: "var(--cream)",
                border: "1px solid var(--line)",
                borderRadius: "10px",
                padding: "14px 18px"
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "8px",
                  marginBottom: "10px"
                }}
              >
                <div>
                  <span className="gp-mono" style={{ fontSize: "0.625rem", color: "var(--forest)" }}>
                    ADDITIONAL SHARED GOAL
                  </span>
                  <div style={{ fontSize: "0.9375rem", fontWeight: 700, color: "var(--forest-ink)" }}>
                    {DEMO_FRIENDS_POD.secondaryGoal.title}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--forest-ink)", opacity: 0.85 }}>
                    {DEMO_FRIENDS_POD.secondaryGoal.description}
                  </div>
                </div>
                <span
                  className="gp-mono"
                  style={{
                    backgroundColor: "var(--cream-2)",
                    border: "1px solid var(--line)",
                    padding: "2px 8px",
                    borderRadius: "999px",
                    fontSize: "0.6875rem",
                    color: "var(--forest-ink)"
                  }}
                >
                  DAILY TARGET: 5 QUESTIONS
                </span>
              </div>

              {/* Two Compact Progress Bars for Alex & Sam */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: compactMobile ? "1fr" : "repeat(2, 1fr)",
                  gap: "12px",
                  paddingTop: "8px",
                  borderTop: "1px solid var(--line)"
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", fontWeight: 600, color: "var(--forest-ink)", marginBottom: "4px" }}>
                    <span>Alex</span>
                    <span>5 / 5 completed ✓</span>
                  </div>
                  <div style={{ width: "100%", height: "5px", backgroundColor: "var(--cream-2)", borderRadius: "999px", overflow: "hidden", border: "1px solid var(--line)" }}>
                    <div style={{ width: "100%", height: "100%", backgroundColor: "var(--sage)" }} />
                  </div>
                </div>

                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", fontWeight: 600, color: "var(--forest-ink)", marginBottom: "4px" }}>
                    <span>Sam (You)</span>
                    <span>{samCheckedIn ? "5 / 5 completed ✓" : "3 / 5 completed"}</span>
                  </div>
                  <div style={{ width: "100%", height: "5px", backgroundColor: "var(--cream-2)", borderRadius: "999px", overflow: "hidden", border: "1px solid var(--line)" }}>
                    <div
                      style={{
                        width: samCheckedIn ? "100%" : "60%",
                        height: "100%",
                        backgroundColor: samCheckedIn ? "var(--sage)" : "var(--butter)",
                        transition: "width 300ms ease-out"
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
