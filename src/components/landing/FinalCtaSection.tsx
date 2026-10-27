import { ArrowRight, Check } from "lucide-react";
import type { UserProfile } from "../../services/auth";

export interface FinalCtaSectionProps {
  user: UserProfile | null;
  onNavigate: (view: "landing" | "login" | "register" | "dashboard") => void;
  onGoToWorkspace: () => void;
}

export default function FinalCtaSection({
  user,
  onNavigate,
  onGoToWorkspace
}: FinalCtaSectionProps) {
  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* 7. FINAL CTA */}
      <section
        aria-labelledby="gp-final-cta-heading"
        className="gp-section"
        style={{
          backgroundColor: "var(--cream-2)",
          borderBottom: "1px solid var(--line)"
        }}
      >
        <div className="gp-container">
          <div style={{ maxWidth: "680px", marginBottom: "48px" }}>
            <p className="gp-mono" style={{ color: "var(--forest)", marginBottom: "16px" }}>
              DAY 01 STARTS TODAY
            </p>
            <h2 id="gp-final-cta-heading" className="gp-h2" style={{ marginBottom: "16px" }}>
              Start the streak.
            </h2>
            <p className="gp-body" style={{ margin: 0 }}>
              Every thirty-day chain begins with a single check-in. Form a Pod for shared goals
              or spin up a project board for your team.
            </p>
          </div>

          {/* 30-cell ribbon where only Day 1 is filled and marked "Today" */}
          <div
            style={{
              padding: "28px 20px",
              backgroundColor: "var(--cream)",
              border: "1px solid var(--line)",
              borderRadius: "12px",
              marginBottom: "40px"
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "20px",
                flexWrap: "wrap",
                gap: "8px"
              }}
            >
              <span className="gp-mono" style={{ color: "var(--forest)" }}>
                YOUR NEXT 30 DAYS · DAY 1 READY
              </span>
              <span className="gp-mono" style={{ color: "var(--forest-ink)" }}>
                DEMO PREVIEW
              </span>
            </div>

            <div
              className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-15"
              style={{
                gap: "8px",
                justifyItems: "center"
              }}
              role="img"
              aria-label="30-day streak ribbon with Day 1 filled and marked Today, and Days 2 through 30 open ahead"
            >
              {Array.from({ length: 30 }, (_, idx) => {
                const day = idx + 1;
                const isDayOne = day === 1;
                return (
                  <div
                    key={day}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "4px"
                    }}
                  >
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "8px",
                        backgroundColor: isDayOne ? "var(--forest)" : "var(--cream)",
                        color: isDayOne ? "var(--cream)" : "var(--forest-ink)",
                        border: isDayOne
                          ? "2px solid var(--forest)"
                          : "1px solid var(--line)",
                        boxShadow: isDayOne ? "0 0 0 3px var(--butter)" : "none",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center"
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
                        {day}
                      </span>
                      {isDayOne && (
                        <Check
                          size={11}
                          strokeWidth={2.5}
                          aria-hidden="true"
                          style={{ marginTop: "2px", color: "var(--cream)" }}
                        />
                      )}
                    </div>

                    {isDayOne && (
                      <span
                        className="gp-mono"
                        style={{
                          fontSize: "0.625rem",
                          backgroundColor: "var(--butter)",
                          color: "var(--forest-ink)",
                          padding: "1px 6px",
                          borderRadius: "999px",
                          border: "1px solid var(--forest)",
                          fontWeight: 600
                        }}
                      >
                        Today
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Primary CTA + Log in link */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "24px"
            }}
          >
            {user ? (
              <button
                type="button"
                onClick={onGoToWorkspace}
                className="gp-btn-primary"
              >
                <span>Go to Workspace</span>
                <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate("register")}
                  className="gp-btn-primary"
                >
                  <span>Start your first streak</span>
                  <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate("login")}
                  style={{
                    minHeight: "52px",
                    minWidth: "44px",
                    padding: "12px 16px",
                    background: "transparent",
                    border: "none",
                    color: "var(--forest-ink)",
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    fontSize: "1.0625rem",
                    textDecoration: "underline",
                    textUnderlineOffset: "4px",
                    textDecorationThickness: "1.5px",
                    cursor: "pointer"
                  }}
                >
                  Log in
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer
        style={{
          backgroundColor: "var(--forest)",
          color: "var(--cream)",
          paddingTop: "56px",
          paddingBottom: "56px"
        }}
      >
        <div
          className="gp-container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px"
          }}
        >
          {/* Left: Wordmark + Mono tagline */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              gap: "20px"
            }}
          >
            <a
              href="#top"
              onClick={(e) => handleAnchorClick(e, "#top")}
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "1.625rem",
                letterSpacing: "-0.04em",
                color: "var(--cream)",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "baseline"
              }}
            >
              <span>GoalPod</span>
              <span
                style={{
                  display: "inline-block",
                  width: "8px",
                  height: "8px",
                  borderRadius: "999px",
                  backgroundColor: "var(--butter)",
                  marginLeft: "2px"
                }}
                aria-hidden="true"
              />
            </a>

            <span className="gp-mono" style={{ color: "var(--cream)", opacity: 0.85 }}>
              BIG GOALS. BETTER TOGETHER.
            </span>
          </div>

          {/* Right: Links only to routes/anchors that exist */}
          <nav
            aria-label="Footer"
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "24px"
            }}
          >
            <a
              href="#how-it-works"
              onClick={(e) => handleAnchorClick(e, "#how-it-works")}
              style={{
                color: "var(--cream)",
                textDecoration: "none",
                fontSize: "0.9375rem",
                fontWeight: 500,
                minHeight: "44px",
                display: "inline-flex",
                alignItems: "center"
              }}
            >
              How it works
            </a>
            <a
              href="#ai-coach"
              onClick={(e) => handleAnchorClick(e, "#ai-coach")}
              style={{
                color: "var(--cream)",
                textDecoration: "none",
                fontSize: "0.9375rem",
                fontWeight: 500,
                minHeight: "44px",
                display: "inline-flex",
                alignItems: "center"
              }}
            >
              AI Coach
            </a>
            <a
              href="#two-modes"
              onClick={(e) => handleAnchorClick(e, "#two-modes")}
              style={{
                color: "var(--cream)",
                textDecoration: "none",
                fontSize: "0.9375rem",
                fontWeight: 500,
                minHeight: "44px",
                display: "inline-flex",
                alignItems: "center"
              }}
            >
              Goal &amp; Project modes
            </a>

            {user ? (
              <button
                type="button"
                onClick={onGoToWorkspace}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--butter)",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.9375rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  minHeight: "44px",
                  padding: "0 4px"
                }}
              >
                Workspace
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate("login")}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "var(--cream)",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9375rem",
                    fontWeight: 500,
                    cursor: "pointer",
                    minHeight: "44px",
                    padding: "0 4px"
                  }}
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("register")}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "var(--butter)",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9375rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    minHeight: "44px",
                    padding: "0 4px"
                  }}
                >
                  Get started
                </button>
              </>
            )}
          </nav>
        </div>
      </footer>
    </>
  );
}
