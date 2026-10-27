import { useState, useEffect, useRef } from "react";
import { SCROLL_DEMO_STEPS } from "./demo-data";
import type { ScrollDemoStepId } from "./demo-data";
import ProductWindow from "./ProductWindow";

export default function ScrollDemoSection() {
  const [activeStep, setActiveStep] = useState<ScrollDemoStepId>("ai-assignment");
  const stepRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;

        // Focal line is at ~40% of viewport height (where user reading attention naturally rests)
        const focalY = window.innerHeight * 0.4;
        let closestStep: ScrollDemoStepId = SCROLL_DEMO_STEPS[0].id;
        let minDistance = Infinity;

        for (const step of SCROLL_DEMO_STEPS) {
          const el = stepRefs.current[step.id];
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          const stepCenter = rect.top + rect.height / 2;
          const dist = Math.abs(stepCenter - focalY);

          if (dist < minDistance) {
            minDistance = dist;
            closestStep = step.id;
          }
        }

        setActiveStep((prev) => (prev !== closestStep ? closestStep : prev));
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleStepClick = (stepId: ScrollDemoStepId) => {
    setActiveStep(stepId);
    const el = stepRefs.current[stepId];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section
      id="see-it-work"
      aria-labelledby="gp-see-it-work-heading"
      className="gp-section"
      style={{
        backgroundColor: "var(--cream)",
        borderBottom: "1px solid var(--line)"
      }}
    >
      <div className="gp-container">
        {/* Section Header */}
        <div style={{ maxWidth: "740px", marginBottom: "64px" }}>
          <p className="gp-mono" style={{ color: "var(--forest)", marginBottom: "16px" }}>
            PROJECT MODE · HOW TEAM EXECUTION WORKS
          </p>
          <h2 id="gp-see-it-work-heading" className="gp-h2">
            From one prompt to a team that finishes together.
          </h2>
        </div>

        <div className="gp-grid-12" style={{ alignItems: "start" }}>
          {/* Left Column (cols 1-5 on desktop): Five Plain-Text Steps */}
          <div className="lg:col-span-5">
            <div
              className="gp-mono"
              style={{
                color: "var(--forest-ink)",
                paddingBottom: "16px",
                borderBottom: "1px solid var(--line)"
              }}
            >
              PROJECT MODE · 5 STEPS
            </div>

            <div style={{ paddingBottom: "160px" }}>
              {SCROLL_DEMO_STEPS.map((step) => {
                const isActive = activeStep === step.id;
                return (
                  <div
                    key={step.id}
                    ref={(el) => {
                      stepRefs.current[step.id] = el;
                    }}
                    data-step-id={step.id}
                    className="py-8 lg:py-16"
                    style={{
                      borderBottom: "1px solid var(--line)",
                      minHeight: "180px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center"
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleStepClick(step.id)}
                      aria-pressed={isActive}
                      style={{
                        width: "100%",
                        textAlign: "left",
                        background: "transparent",
                        border: "none",
                        padding: 0,
                        cursor: "pointer",
                        display: "block"
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "12px",
                          marginBottom: "12px"
                        }}
                      >
                        <span
                          className="gp-mono"
                          style={{
                            color: isActive ? "var(--forest-ink)" : "var(--forest)",
                            backgroundColor: isActive ? "var(--butter)" : "transparent",
                            border: isActive ? "1px solid var(--forest)" : "1px solid transparent",
                            padding: isActive ? "2px 8px" : "2px 0",
                            borderRadius: "999px",
                            transition: "all 200ms ease-out"
                          }}
                        >
                          {step.stepNum} · {step.featureTag}
                        </span>

                        {isActive && (
                          <span
                            className="gp-mono hidden lg:inline-block"
                            style={{ fontSize: "0.6875rem", color: "var(--forest)" }}
                          >
                            ACTIVE VIEW
                          </span>
                        )}
                      </div>

                      <h3
                        className="gp-h3"
                        style={{
                          marginBottom: "10px",
                          color: "var(--forest)"
                        }}
                      >
                        {step.headline}
                      </h3>

                      <p
                        className="gp-body"
                        style={{
                          fontSize: "1rem",
                          margin: 0,
                          color: "var(--forest-ink)",
                          opacity: isActive ? 1 : 0.78,
                          transition: "opacity 200ms ease-out"
                        }}
                      >
                        {step.body}
                      </p>
                    </button>

                    {/* Mobile Inline Cropped Product State (No sticky on mobile, pointer-events none to avoid scroll capture) */}
                    <div
                      className="block lg:hidden"
                      style={{
                        marginTop: "20px",
                        maxHeight: "340px",
                        overflow: "hidden",
                        borderRadius: "12px",
                        borderBottom: "1px solid var(--line)",
                        pointerEvents: "none"
                      }}
                    >
                      <ProductWindow
                        focusedStep={step.id}
                        compactMobile
                        idPrefix={`mobile-step-${step.stepNum}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column (cols 6-12 on desktop): Sticky ProductWindow */}
          <div
            className="hidden lg:block lg:col-span-7"
            style={{
              position: "sticky",
              top: "96px",
              alignSelf: "start"
            }}
          >
            <ProductWindow focusedStep={activeStep} idPrefix="sticky-demo-pw" />
          </div>
        </div>
      </div>
    </section>
  );
}
