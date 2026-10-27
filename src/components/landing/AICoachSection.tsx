import { AI_COACH_BASIS_ITEMS } from "./demo-data";

export default function AICoachSection() {
  return (
    <section
      id="ai-coach"
      aria-labelledby="gp-ai-coach-heading"
      className="gp-section"
      style={{
        backgroundColor: "var(--forest-ink)",
        color: "var(--cream)"
      }}
    >
      <div className="gp-container">
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "24px",
            paddingBottom: "48px",
            borderBottom: "1px solid rgba(244, 240, 228, 0.22)"
          }}
        >
          <div>
            <p
              className="gp-mono"
              style={{
                color: "var(--butter)",
                marginBottom: "16px"
              }}
            >
              AI PRODUCTIVITY COACH
            </p>
            <h2
              id="gp-ai-coach-heading"
              className="gp-h2"
              style={{
                color: "var(--cream)"
              }}
            >
              A coach that has read your board.
            </h2>
          </div>

          <p
            className="gp-body"
            style={{
              color: "var(--cream)",
              maxWidth: "44ch",
              margin: 0
            }}
          >
            The coach looks at your actual progress and suggests the next step.
          </p>
        </div>

        {/* Main 12-col split: Large-type demo coach message + Mono "WHAT THIS IS BASED ON" list */}
        <div
          className="gp-grid-12"
          style={{
            paddingTop: "48px",
            alignItems: "start"
          }}
        >
          {/* Left: Large-type demo coach message (cols 1-7) */}
          <div className="lg:col-span-7" style={{ paddingRight: "16px" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "24px"
              }}
            >
              <span
                className="gp-mono"
                style={{
                  backgroundColor: "var(--butter)",
                  color: "var(--forest-ink)",
                  padding: "3px 10px",
                  borderRadius: "999px",
                  fontSize: "0.6875rem",
                  fontWeight: 600
                }}
              >
                COACH BRIEF · DEMO DATA
              </span>
            </div>

            <blockquote
              style={{
                margin: 0,
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "clamp(1.625rem, 3.2vw, 2.5rem)",
                lineHeight: 1.18,
                letterSpacing: "-0.025em",
                color: "var(--cream)"
              }}
            >
              &ldquo;Two tasks haven&rsquo;t moved this week. Start with the literature review,
              since three others depend on it.&rdquo;
            </blockquote>
          </div>

          {/* Right: Mono "WHAT THIS IS BASED ON" list (cols 8-12) */}
          <div
            className="lg:col-span-5 lg:pl-8 lg:border-l"
            style={{
              borderColor: "rgba(244, 240, 228, 0.22)"
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: "16px",
                borderBottom: "1px solid rgba(244, 240, 228, 0.22)"
              }}
            >
              <span className="gp-mono" style={{ color: "var(--butter)" }}>
                WHAT THIS IS BASED ON
              </span>
              <span className="gp-mono" style={{ color: "var(--cream)", opacity: 0.75 }}>
                DEMO VALUES
              </span>
            </div>

            <dl style={{ margin: 0 }}>
              {AI_COACH_BASIS_ITEMS.map((item) => (
                <div
                  key={item.label}
                  style={{
                    paddingTop: "20px",
                    paddingBottom: "20px",
                    borderBottom: "1px solid rgba(244, 240, 228, 0.22)"
                  }}
                >
                  <dt
                    className="gp-mono"
                    style={{
                      color: "var(--cream)",
                      opacity: 0.75,
                      marginBottom: "6px"
                    }}
                  >
                    {item.label}
                  </dt>
                  <dd
                    style={{
                      margin: 0,
                      fontFamily: "var(--font-body)",
                      fontWeight: 500,
                      fontSize: "1.0625rem",
                      color: "var(--cream)"
                    }}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
