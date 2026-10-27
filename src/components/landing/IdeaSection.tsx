const IDEA_PILLARS = [
  {
    numeral: "01",
    tag: "CONSISTENCY",
    mode: "Goal + Project",
    title: "Small days, counted.",
    sentence: "Daily check-ins turn abstract semester ambitions into a visible chain of finished work."
  },
  {
    numeral: "02",
    tag: "COMMUNITY",
    mode: "Goal Mode",
    title: "Streaks are louder in company.",
    sentence: "When your whole pod shares one streak, showing up becomes something you do for each other."
  },
  {
    numeral: "03",
    tag: "ACCOUNTABILITY",
    mode: "Project Mode",
    title: "Nothing stalls in silence.",
    sentence: "Unmoved tasks surface automatically so teammates can step in, unblock, or rebalance the load early."
  }
];

export default function IdeaSection() {
  return (
    <section
      aria-labelledby="gp-idea-heading"
      className="gp-section"
      style={{
        borderTop: "1px solid var(--line)",
        borderBottom: "1px solid var(--line)"
      }}
    >
      <div className="gp-container">
        <div style={{ maxWidth: "880px", marginBottom: "64px" }}>
          <p className="gp-mono" style={{ color: "var(--forest)", marginBottom: "16px" }}>
            THE PHILOSOPHY
          </p>
          <h2 id="gp-idea-heading" className="gp-h2">
            Personal ambition gets stronger with consistency, community and accountability.
          </h2>
        </div>

        {/* Three columns divided by hairlines */}
        <div
          className="grid grid-cols-1 md:grid-cols-3"
          style={{
            borderTop: "1px solid var(--line)"
          }}
        >
          {IDEA_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.numeral}
              style={{
                paddingTop: "32px",
                paddingBottom: "32px",
                paddingRight: idx < 2 ? "24px" : "0",
                paddingLeft: idx > 0 ? "0" : "0",
                borderBottom: "1px solid var(--line)"
              }}
              className={idx > 0 ? "md:pl-8 md:border-l md:border-[var(--line)]" : ""}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  marginBottom: "24px"
                }}
              >
                <span className="gp-mono" style={{ color: "var(--forest)" }}>
                  {pillar.numeral} {pillar.tag}
                </span>
                <span
                  className="gp-mono"
                  style={{
                    color: "var(--forest-ink)",
                    backgroundColor: "var(--cream-2)",
                    border: "1px solid var(--line)",
                    padding: "2px 8px",
                    borderRadius: "999px",
                    fontSize: "0.6875rem"
                  }}
                >
                  {pillar.mode}
                </span>
              </div>

              <h3 className="gp-h3" style={{ marginBottom: "12px" }}>
                {pillar.title}
              </h3>

              <p
                className="gp-body"
                style={{
                  fontSize: "1.0625rem",
                  margin: 0,
                  color: "var(--forest-ink)"
                }}
              >
                {pillar.sentence}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
