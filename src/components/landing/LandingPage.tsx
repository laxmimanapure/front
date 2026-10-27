import "./landing.css";
import type { UserProfile } from "../../services/auth";
import LandingNav from "./LandingNav";
import HeroSection from "./HeroSection";
import StreakRibbon from "./StreakRibbon";
import ProductWindow from "./ProductWindow";
import IdeaSection from "./IdeaSection";
import ScrollDemoSection from "./ScrollDemoSection";
import AICoachSection from "./AICoachSection";
import TwoModesSection from "./TwoModesSection";
import HowItStartsSection from "./HowItStartsSection";
import FinalCtaSection from "./FinalCtaSection";

export interface LandingPageProps {
  user: UserProfile | null;
  onNavigate: (view: "landing" | "login" | "register" | "dashboard") => void;
  onGoToWorkspace: () => void;
  onLogout: () => void;
}

export default function LandingPage({
  user,
  onNavigate,
  onGoToWorkspace,
  onLogout
}: LandingPageProps) {
  return (
    <div className="gp-landing">
      <LandingNav
        user={user}
        onNavigate={onNavigate}
        onGoToWorkspace={onGoToWorkspace}
        onLogout={onLogout}
      />

      <main id="main-content">
        {/* Phase 2: Hero */}
        <HeroSection
          user={user}
          onNavigate={onNavigate}
          onGoToWorkspace={onGoToWorkspace}
        />

        {/* Phase 3: Streak Ribbon (bottom of hero, full width) */}
        <StreakRibbon />

        {/* Phase 4: Product Window directly below the ribbon */}
        <section
          aria-label="GoalPod Product Workspace Preview"
          style={{
            paddingTop: "48px",
            paddingBottom: "96px",
            backgroundColor: "var(--cream)"
          }}
        >
          <div className="gp-container">
            <ProductWindow initialMode="goal" idPrefix="hero-product-window" />
          </div>
        </section>

        {/* Phase 5.2: The Idea */}
        <IdeaSection />

        {/* Phase 5.3: See It Work (Scroll Demo) */}
        <ScrollDemoSection />

        {/* Phase 5.4: AI Productivity Coach (Full-bleed forest-ink dark section) */}
        <AICoachSection />

        {/* Phase 5.5: Two Ways To Work */}
        <TwoModesSection />

        {/* Phase 5.6: How It Starts */}
        <HowItStartsSection />

        {/* Phase 5.7 & 5.8: Final CTA & Footer */}
        <FinalCtaSection
          user={user}
          onNavigate={onNavigate}
          onGoToWorkspace={onGoToWorkspace}
        />
      </main>
    </div>
  );
}
