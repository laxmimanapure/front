import { HOW_IT_STARTS_STEPS } from "./demo-data";

export default function HowItStartsSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="gp-how-it-starts-heading"
      className="gp-section"
      style={{
        backgroundColor: "var(--cream)",
        borderBottom: "1px solid var(--line)"
      }}
    >
      <div className="gp-container">
        <div style={{ maxWidth: "680px", marginBottom: "72px" }}>
          <p className="gp-mono" style={{ color: "var(--forest)", marginBottom: "16px" }}>
            HOW IT STARTS
          </p>
          <h2 id="gp-how-it-starts-heading" className="gp-h2">
            Three steps to keep the thread unbroken.
          </h2>
        </div>

        {/* Three steps joined by a thin horizontal line on desktop, vertical line on mobile */}
        <div style={{ position: "relative" }}>
          {/* Connecting line on desktop */}
          <div
            className="hidden md:block"
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "22px",
              left: "24px",
              right: "24px",
              height: "1px",
              backgroundColor: "var(--forest)"
            }}
          />

          <ol
            className="grid grid-cols-1 md:grid-cols-3"
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              gap: "40px",
              position: "relative",
              zIndex: 1
            }}
          >
            {HOW_IT_STARTS_STEPS.map((step, idx) => (
              <li
                key={step.num}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start"
                }}
              >
                {/* Numbered Node */}
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "999px",
                    backgroundColor: idx === 0 ? "var(--butter)" : "var(--cream)",
                    color: "var(--forest-ink)",
                    border: "1.5px solid var(--forest)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-mono)",
                    fontWeight: 600,
                    fontSize: "0.875rem",
                    marginBottom: "24px"
                  }}
                >
                  {step.num}
                </div>

                <h3 className="gp-h3" style={{ marginBottom: "12px" }}>
                  {step.title}
                </h3>

                <p className="gp-body" style={{ fontSize: "1.0625rem", margin: 0 }}>
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
