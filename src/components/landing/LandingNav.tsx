import { useState, useEffect, useRef } from "react";
import { Menu, X, ArrowRight, LogOut, User } from "lucide-react";
import type { UserProfile } from "../../services/auth";

export interface LandingNavProps {
  user: UserProfile | null;
  onNavigate: (view: "landing" | "login" | "register" | "dashboard") => void;
  onGoToWorkspace: () => void;
  onLogout: () => void;
}

const NAV_LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "AI Coach", href: "#ai-coach" },
  { label: "Goal & Project modes", href: "#two-modes" }
];

export default function LandingNav({
  user,
  onNavigate,
  onGoToWorkspace,
  onLogout
}: LandingNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Trap focus and close on Escape when mobile sheet is open
  useEffect(() => {
    if (!sheetOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const sheetEl = sheetRef.current;
    const focusableElements = sheetEl
      ? Array.from(
          sheetEl.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
      : [];

    if (focusableElements.length > 0) {
      focusableElements[0].focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setSheetOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (e.key === "Tab" && focusableElements.length > 0) {
        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [sheetOpen]);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setSheetOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <a href="#main-content" className="gp-skip-link">
        Skip to main content
      </a>

      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          backgroundColor: "rgba(244, 240, 228, 0.92)",
          backdropFilter: "blur(6px)",
          borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
          transition: "border-color 200ms ease-out"
        }}
      >
        <div
          className="gp-container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            minHeight: "76px"
          }}
        >
          {/* Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "1.625rem",
              letterSpacing: "-0.04em",
              color: "var(--forest)",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "baseline",
              minHeight: "44px",
              lineHeight: "44px"
            }}
            aria-label="GoalPod home"
          >
            <span>GoalPod</span>
            <span
              style={{
                display: "inline-block",
                width: "8px",
                height: "8px",
                borderRadius: "999px",
                backgroundColor: "var(--butter)",
                marginLeft: "2px",
                border: "1px solid var(--forest)"
              }}
              aria-hidden="true"
            />
          </a>

          {/* Desktop Anchor Links */}
          <nav
            aria-label="Primary"
            className="gp-nav-desktop"
            style={{ alignItems: "center", gap: "32px" }}
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 500,
                  fontSize: "1rem",
                  color: "var(--forest-ink)",
                  textDecoration: "none",
                  minHeight: "44px",
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "0 4px"
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Auth Actions (Desktop) */}
          <div className="gp-nav-desktop" style={{ alignItems: "center", gap: "20px" }}>
            {user ? (
              <>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "0.9375rem",
                    fontWeight: 600,
                    color: "var(--forest)"
                  }}
                >
                  <User size={18} strokeWidth={1.5} aria-hidden="true" />
                  {user.name}
                </span>
                <button
                  type="button"
                  onClick={onGoToWorkspace}
                  className="gp-btn-nav"
                >
                  <span>Go to Workspace</span>
                  <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onLogout}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    minHeight: "44px",
                    padding: "8px 12px",
                    background: "transparent",
                    border: "1px solid var(--line)",
                    borderRadius: "999px",
                    color: "var(--forest-ink)",
                    fontFamily: "var(--font-body)",
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    cursor: "pointer"
                  }}
                >
                  <LogOut size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate("login")}
                  style={{
                    minHeight: "44px",
                    padding: "8px 12px",
                    background: "transparent",
                    border: "none",
                    color: "var(--forest-ink)",
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    fontSize: "1rem",
                    cursor: "pointer",
                    textDecoration: "underline",
                    textUnderlineOffset: "4px",
                    textDecorationThickness: "1.5px"
                  }}
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("register")}
                  className="gp-btn-nav"
                >
                  <span>Get started</span>
                </button>
              </>
            )}
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setSheetOpen(true)}
            className="gp-nav-mobile-btn"
            aria-label="Open navigation menu"
            aria-expanded={sheetOpen}
            aria-controls="gp-mobile-nav-sheet"
            style={{
              minWidth: "44px",
              minHeight: "44px",
              background: "transparent",
              border: "1px solid var(--line)",
              borderRadius: "8px",
              color: "var(--forest)",
              cursor: "pointer"
            }}
          >
            <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Sheet */}
      {sheetOpen && (
        <div
          id="gp-mobile-nav-sheet"
          ref={sheetRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 60,
            backgroundColor: "var(--cream)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "20px"
          }}
        >
          {/* Sheet Top Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              minHeight: "56px",
              borderBottom: "1px solid var(--line)",
              paddingBottom: "16px"
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "1.625rem",
                letterSpacing: "-0.04em",
                color: "var(--forest)",
                display: "inline-flex",
                alignItems: "baseline"
              }}
            >
              GoalPod
              <span
                style={{
                  display: "inline-block",
                  width: "8px",
                  height: "8px",
                  borderRadius: "999px",
                  backgroundColor: "var(--butter)",
                  marginLeft: "2px",
                  border: "1px solid var(--forest)"
                }}
                aria-hidden="true"
              />
            </span>
            <button
              type="button"
              onClick={() => {
                setSheetOpen(false);
                menuButtonRef.current?.focus();
              }}
              aria-label="Close navigation menu"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: "44px",
                minHeight: "44px",
                background: "transparent",
                border: "1px solid var(--line)",
                borderRadius: "8px",
                color: "var(--forest)",
                cursor: "pointer"
              }}
            >
              <X size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          {/* Large Sheet Links */}
          <nav
            aria-label="Mobile"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              marginTop: "32px",
              marginBottom: "auto"
            }}
          >
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                  padding: "20px 0",
                  borderBottom: "1px solid var(--line)",
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: "2.25rem",
                  letterSpacing: "-0.03em",
                  color: "var(--forest)",
                  textDecoration: "none"
                }}
              >
                <span>{item.label}</span>
                <span className="gp-mono" style={{ color: "var(--forest-ink)" }}>
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          {/* Sheet Bottom CTAs */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              paddingTop: "24px",
              borderTop: "1px solid var(--line)"
            }}
          >
            {user ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setSheetOpen(false);
                    onGoToWorkspace();
                  }}
                  className="gp-btn-primary"
                  style={{ width: "100%" }}
                >
                  <span>Go to Workspace</span>
                  <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSheetOpen(false);
                    onLogout();
                  }}
                  className="gp-btn-secondary"
                  style={{ width: "100%" }}
                >
                  <LogOut size={20} strokeWidth={1.5} aria-hidden="true" />
                  <span>Logout ({user.name})</span>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setSheetOpen(false);
                    onNavigate("register");
                  }}
                  className="gp-btn-primary"
                  style={{ width: "100%" }}
                >
                  <span>Get started</span>
                  <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSheetOpen(false);
                    onNavigate("login");
                  }}
                  className="gp-btn-secondary"
                  style={{ width: "100%" }}
                >
                  <span>Log in</span>
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
