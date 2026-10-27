import { ArrowRight, PlayCircle } from "lucide-react";
import type { UserProfile } from "../../services/auth";

export interface HeroSectionProps {
  user: UserProfile | null;
  onNavigate: (view: "landing" | "login" | "register" | "dashboard") => void;
  onGoToWorkspace: () => void;
}

export default function HeroSection({
  user,
  onNavigate,
  onGoToWorkspace
}: HeroSectionProps) {
  const handleSeeInAction = () => {
    const el = document.getElementById("see-it-work");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="top"
      aria-labelledby="gp-hero-heading"
      style={{
        paddingTop: "48px",
        paddingBottom: "56px",
        position: "relative",
        overflow: "hidden"
      }}
    >
      <div className="gp-container">
        <div
          className="gp-grid-12"
          style={{
            alignItems: "center"
          }}
        >
          {/* Left Column (cols 1-7) */}
          <div className="lg:col-span-7" style={{ position: "relative", zIndex: 2 }}>
            <p
              className="gp-mono"
              style={{
                color: "var(--forest)",
                marginBottom: "20px",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "4px 12px",
                backgroundColor: "var(--cream-2)",
                border: "1px solid var(--line)",
                borderRadius: "999px"
              }}
            >
              GOALS · HABITS · TEAMS
            </p>

            <h1 id="gp-hero-heading" className="gp-h1" style={{ marginBottom: "28px" }}>
              <span style={{ display: "block" }}>Big goals.</span>
              <span style={{ display: "block", marginTop: "4px" }}>
                Better{" "}
                <span
                  style={{
                    position: "relative",
                    display: "inline-block",
                    fontFamily: "var(--font-hand)",
                    fontWeight: 400,
                    fontSize: "1.15em",
                    lineHeight: 0.9,
                    color: "var(--forest)",
                    transform: "rotate(-3deg)",
                    padding: "0 6px",
                    marginLeft: "2px"
                  }}
                >
                  {/* Hand-drawn butter brush swash behind/under "together" */}
                  <svg
                    className="gp-swash-animate"
                    aria-hidden="true"
                    viewBox="0 0 280 54"
                    fill="none"
                    preserveAspectRatio="none"
                    style={{
                      position: "absolute",
                      left: "-4px",
                      right: "-8px",
                      bottom: "2px",
                      width: "calc(100% + 12px)",
                      height: "44%",
                      zIndex: -1,
                      pointerEvents: "none"
                    }}
                  >
                    <path
                      d="M6 34C64 20 158 14 272 24C224 34 114 38 14 46C88 44 196 38 264 42"
                      stroke="#F2C230"
                      strokeWidth="22"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span style={{ position: "relative", zIndex: 1 }}>together</span>
                  <span
                    style={{
                      color: "var(--butter)",
                      WebkitTextStroke: "1.5px var(--forest)",
                      fontFamily: "var(--font-display)",
                      fontWeight: 800,
                      fontSize: "0.85em",
                      marginLeft: "2px"
                    }}
                  >
                    .
                  </span>

                  {/* Short butter spark lines (decorative, aria-hidden) */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 36 36"
                    fill="none"
                    style={{
                      position: "absolute",
                      top: "-10px",
                      right: "-26px",
                      width: "28px",
                      height: "28px",
                      pointerEvents: "none"
                    }}
                  >
                    <path
                      d="M6 16L18 4M14 24L30 16M12 31L26 29"
                      stroke="#F2C230"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M6 16L18 4M14 24L30 16M12 31L26 29"
                      stroke="#1F4A38"
                      strokeWidth="1"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            <p
              className="gp-body"
              style={{
                maxWidth: "52ch",
                marginBottom: "20px",
                color: "var(--forest-ink)",
                fontWeight: 400
              }}
            >
              GoalPod turns ambitions into daily habits your whole team can see. AI plans the
              tasks, shared streaks keep everyone showing up, and nothing quietly stalls.
            </p>

            <p
              className="gp-mono"
              style={{
                color: "var(--forest)",
                marginBottom: "32px"
              }}
            >
              GOAL MODE FOR POD HABITS · PROJECT MODE FOR TEAM DELIVERABLES
            </p>

            {/* Hero CTA Row */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "16px"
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
                <button
                  type="button"
                  onClick={() => onNavigate("register")}
                  className="gp-btn-primary"
                >
                  <span>Get started</span>
                  <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={handleSeeInAction}
                className="gp-btn-secondary"
              >
                <PlayCircle size={20} strokeWidth={1.5} aria-hidden="true" />
                <span>See it in action</span>
              </button>
            </div>
          </div>

          {/* Right Column (cols 8-12): Illustration & Flat Shapes Composition */}
          <div
            className="lg:col-span-5"
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-start"
            }}
          >
            {/* Non-overlapping top bar: Handwritten margin note on left + TEAM STREAK · DEMO / DAY 23 on right */}
            <div
              style={{
                width: "100%",
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "8px",
                position: "relative",
                zIndex: 4
              }}
            >
              {/* Handwritten margin note: "Same team. Bigger dreams." */}
              <div style={{ transform: "rotate(-3deg)", paddingTop: "4px" }}>
                <span
                  className="gp-hand"
                  style={{
                    fontSize: "1.5rem",
                    color: "var(--forest)",
                    display: "block"
                  }}
                >
                  Same team. Bigger dreams.
                </span>
                {/* Doodle 1: Curved line under margin note */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 140 24"
                  fill="none"
                  style={{ width: "112px", height: "16px", marginTop: "-2px" }}
                >
                  <path
                    d="M4 14C42 4 94 6 132 18M124 10L134 19L121 22"
                    stroke="#1F4A38"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Top-right: TEAM STREAK · DEMO and DAY 23 in Bricolage with hand-drawn butter underline */}
              <div
                style={{
                  textAlign: "right",
                  backgroundColor: "var(--cream)",
                  padding: "8px 12px",
                  border: "1px solid var(--line)",
                  borderRadius: "8px",
                  marginLeft: "auto"
                }}
              >
                <span
                  className="gp-mono"
                  style={{ display: "block", color: "var(--forest-ink)", marginBottom: "2px" }}
                >
                  TEAM STREAK · DEMO
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: "1.625rem",
                    letterSpacing: "-0.03em",
                    color: "var(--forest)",
                    lineHeight: 1,
                    display: "inline-block",
                    position: "relative"
                  }}
                >
                  DAY 23
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 110 10"
                    fill="none"
                    style={{
                      display: "block",
                      width: "100%",
                      height: "8px",
                      marginTop: "2px"
                    }}
                  >
                    <path
                      d="M3 6C34 2 76 2 107 6"
                      stroke="#F2C230"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </div>
            </div>

            {/* Illustration stage with flat butter half-circle blob, two sage leaves, 2 doodles, sticky note & plant */}
            <div
              style={{
                position: "relative",
                width: "100%",
                minHeight: "360px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                paddingTop: "24px",
                paddingBottom: "28px"
              }}
            >
              {/* Sage Leaf Shapes behind the butter half-circle blob (flat, solid) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 460 360"
                fill="none"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  zIndex: 1,
                  pointerEvents: "none"
                }}
              >
                {/* Sage leaf 1 (top-left behind blob) */}
                <path
                  d="M48 112C40 56 88 16 146 28C148 82 106 120 48 112Z"
                  fill="#5F8F6B"
                />
                <path
                  d="M62 102C90 76 116 54 138 36"
                  stroke="#1F4A38"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Sage leaf 2 (right behind blob, partly cropped at edge) */}
                <path
                  d="M342 140C384 94 438 102 458 152C418 192 368 188 342 140Z"
                  fill="#5F8F6B"
                />
                <path
                  d="M352 142C386 144 418 148 446 152"
                  stroke="#1F4A38"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Large flat butter half-circle arch/blob */}
                <path
                  d="M78 336V176C78 88 148 22 236 22C324 22 394 88 394 176V336H78Z"
                  fill="#F2C230"
                  stroke="#1F4A38"
                  strokeWidth="2"
                />
              </svg>

              {/* Doodle 2: Hand-drawn crown (top center) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 44 34"
                fill="none"
                style={{
                  position: "absolute",
                  top: "14px",
                  left: "52%",
                  width: "36px",
                  height: "28px",
                  zIndex: 4,
                  transform: "rotate(8deg)",
                  pointerEvents: "none"
                }}
              >
                <path
                  d="M6 26L4 10L15 18L22 6L29 18L40 10L38 26H6Z"
                  fill="#F2C230"
                  stroke="#1F4A38"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Doodle 3: Hand-drawn star (left mid) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 36 36"
                fill="none"
                style={{
                  position: "absolute",
                  bottom: "118px",
                  left: "12px",
                  width: "26px",
                  height: "26px",
                  zIndex: 4,
                  pointerEvents: "none"
                }}
              >
                <path
                  d="M18 3L21.5 13.5L32 18L21.5 22.5L18 33L14.5 22.5L4 18L14.5 13.5L18 3Z"
                  fill="#F2C230"
                  stroke="#1F4A38"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Center Illustration inside the butter half-circle blob (Clearly labelled placeholder for missing src/assets/hero-illustration.png) */}
              <div
                role="img"
                aria-label="Illustration of three teammates checking in on shared daily habits and sprint tasks together (placeholder for src/assets/hero-illustration.png)"
                style={{
                  position: "relative",
                  zIndex: 2,
                  width: "264px",
                  marginTop: "20px",
                  backgroundColor: "var(--cream)",
                  border: "2px solid var(--forest)",
                  borderRadius: "12px",
                  padding: "14px",
                  textAlign: "center"
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderBottom: "1px solid var(--line)",
                    paddingBottom: "8px",
                    marginBottom: "10px"
                  }}
                >
                  <span className="gp-mono" style={{ fontSize: "0.625rem", color: "var(--forest)" }}>
                    ILLUSTRATION PLACEHOLDER
                  </span>
                  <span
                    className="gp-mono"
                    style={{
                      fontSize: "0.625rem",
                      backgroundColor: "var(--cream-2)",
                      padding: "2px 6px",
                      borderRadius: "4px",
                      color: "var(--forest-ink)"
                    }}
                  >
                    hero-illustration.png
                  </span>
                </div>

                {/* Warm hand-drawn line-art SVG scene of 3 teammates & shared board */}
                <svg
                  viewBox="0 0 240 165"
                  fill="none"
                  aria-hidden="true"
                  style={{ width: "100%", height: "auto", display: "block" }}
                >
                  {/* Shared board frame in background */}
                  <rect
                    x="16"
                    y="8"
                    width="208"
                    height="64"
                    rx="6"
                    fill="#EBE5D2"
                    stroke="#1F4A38"
                    strokeWidth="2"
                  />
                  {/* Board check cells */}
                  <rect x="28" y="20" width="22" height="22" rx="4" fill="#1F4A38" />
                  <path d="M34 31L38 35L45 26" stroke="#F4F0E4" strokeWidth="2" strokeLinecap="round" />
                  <rect x="56" y="20" width="22" height="22" rx="4" fill="#1F4A38" />
                  <path d="M62 31L66 35L73 26" stroke="#F4F0E4" strokeWidth="2" strokeLinecap="round" />
                  <rect x="84" y="20" width="22" height="22" rx="4" fill="#F2C230" stroke="#1F4A38" strokeWidth="2" />
                  <circle cx="95" cy="31" r="3.5" fill="#12251C" />
                  {/* Board task lines */}
                  <line x1="120" y1="24" x2="208" y2="24" stroke="#1F4A38" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="120" y1="36" x2="188" y2="36" stroke="#5F8F6B" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="28" y1="54" x2="164" y2="54" stroke="#1F4A38" strokeWidth="2" strokeLinecap="round" />

                  {/* Three hand-drawn teammates at bottom */}
                  {/* Person 1 (left) */}
                  <circle cx="56" cy="102" r="15" fill="#F4F0E4" stroke="#1F4A38" strokeWidth="2.2" />
                  <path d="M44 96C48 86 64 86 68 96" fill="#1F4A38" />
                  <circle cx="52" cy="103" r="1.5" fill="#12251C" />
                  <circle cx="61" cy="103" r="1.5" fill="#12251C" />
                  <path d="M53 108C55 110 58 110 60 108" stroke="#12251C" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M32 156C34 130 44 122 56 122C68 122 78 130 80 156" fill="#5F8F6B" stroke="#1F4A38" strokeWidth="2.2" />

                  {/* Person 2 (center, raising hand to board) */}
                  <circle cx="120" cy="96" r="16" fill="#F4F0E4" stroke="#1F4A38" strokeWidth="2.2" />
                  <path d="M106 90C110 78 130 78 134 90" fill="#1F4A38" />
                  <circle cx="115" cy="97" r="1.5" fill="#12251C" />
                  <circle cx="125" cy="97" r="1.5" fill="#12251C" />
                  <path d="M116 103C119 106 122 106 125 103" stroke="#12251C" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M92 156C95 126 106 116 120 116C134 116 145 126 148 156" fill="#1F4A38" stroke="#1F4A38" strokeWidth="2.2" />

                  {/* Person 3 (right) */}
                  <circle cx="184" cy="102" r="15" fill="#F4F0E4" stroke="#1F4A38" strokeWidth="2.2" />
                  <path d="M171 95C176 85 192 85 197 95" fill="#1F4A38" />
                  <circle cx="180" cy="103" r="1.5" fill="#12251C" />
                  <circle cx="189" cy="103" r="1.5" fill="#12251C" />
                  <path d="M180 108C183 110 186 110 188 108" stroke="#12251C" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M160 156C162 130 172 122 184 122C196 122 206 130 208 156" fill="#F2C230" stroke="#1F4A38" strokeWidth="2.2" />
                </svg>
              </div>

              {/* Butter Sticky Note: "Plan / Do / Grow / Repeat" in Caveat Brush */}
              <div
                style={{
                  position: "absolute",
                  bottom: "4px",
                  left: "4px",
                  zIndex: 4,
                  backgroundColor: "var(--butter)",
                  color: "var(--forest-ink)",
                  border: "2px solid var(--forest)",
                  borderRadius: "8px",
                  padding: "10px 14px",
                  transform: "rotate(-3deg)",
                  minWidth: "130px"
                }}
              >
                <div
                  style={{
                    width: "32px",
                    height: "6px",
                    backgroundColor: "var(--cream)",
                    border: "1px solid var(--forest)",
                    margin: "-14px auto 6px auto"
                  }}
                  aria-hidden="true"
                />
                <p
                  className="gp-hand"
                  style={{
                    fontSize: "1.5rem",
                    lineHeight: 1.05,
                    color: "var(--forest-ink)",
                    margin: 0
                  }}
                >
                  Plan / Do /
                  <br />
                  Grow / Repeat
                </p>
              </div>

              {/* Small Plant at bottom right (flat SVG) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 88 108"
                fill="none"
                style={{
                  position: "absolute",
                  bottom: "0px",
                  right: "4px",
                  width: "72px",
                  height: "88px",
                  zIndex: 4,
                  pointerEvents: "none"
                }}
              >
                {/* Pot */}
                <path
                  d="M24 68H64L58 102H30L24 68Z"
                  fill="#EBE5D2"
                  stroke="#1F4A38"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                {/* Stems & sage leaves */}
                <path d="M44 68V28" stroke="#1F4A38" strokeWidth="2.2" strokeLinecap="round" />
                <path
                  d="M44 52C26 50 16 36 22 22C36 24 44 38 44 52Z"
                  fill="#5F8F6B"
                  stroke="#1F4A38"
                  strokeWidth="2"
                />
                <path
                  d="M44 42C62 40 72 26 66 12C52 14 44 28 44 42Z"
                  fill="#5F8F6B"
                  stroke="#1F4A38"
                  strokeWidth="2"
                />
                <path
                  d="M44 28C36 16 40 6 44 4C48 6 52 16 44 28Z"
                  fill="#1F4A38"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
