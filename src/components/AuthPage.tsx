import { useState, useEffect } from "react";
import { Eye, EyeOff, AlertCircle, Loader2 } from "lucide-react";
import { authService } from "../services/auth";
import type { UserProfile } from "../services/auth";
import AuthShell from "./auth/AuthShell";

interface AuthPageProps {
  initialMode: "login" | "register";
  onNavigate: (view: "landing" | "login" | "register") => void;
  onAuthSuccess: (user: UserProfile) => void;
}

export default function AuthPage({ initialMode, onNavigate, onAuthSuccess }: AuthPageProps) {
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Sync mode with initialMode if changed by parent router
  useEffect(() => {
    setMode(initialMode);
    setError(null);
  }, [initialMode]);

  // Capture OAuth callback errors from the query string
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlErr = params.get("error");
    if (urlErr) {
      setError(decodeURIComponent(urlErr));
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      let user: UserProfile;
      if (mode === "login") {
        user = await authService.login(email, password);
      } else {
        if (!agreeTerms) {
          throw new Error("You must agree to the Terms and Privacy Policy.");
        }
        if (password !== confirmPassword) {
          throw new Error("Passwords do not match.");
        }
        user = await authService.register(name, email, password);
      }
      onAuthSuccess(user);
      onNavigate("landing");
    } catch (err: any) {
      if (err.message === "Failed to fetch") {
        setError("Cannot connect to server. Please ensure backend is running on port 5000.");
      } else {
        setError(err.message || "An authentication error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleModeSwitch = (newMode: "login" | "register") => {
    setMode(newMode);
    setError(null);
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setName("");
    onNavigate(newMode);
  };

  const isLogin = mode === "login";

  return (
    <AuthShell onNavigateHome={() => onNavigate("landing")}>
      {/* Eyebrow */}
      <div className="mb-2">
        <span
          className="gp-mono"
          style={{
            fontSize: "0.75rem",
            color: "var(--forest)",
            fontWeight: 700,
            letterSpacing: "0.08em"
          }}
        >
          {isLogin ? "WELCOME BACK" : "NEW HERE"}
        </span>
      </div>

      {/* Main Heading (Bricolage Grotesque 800, tight, ends with forest dot) */}
      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 800,
          fontSize: "clamp(2rem, 4vw, 2.5rem)",
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
          color: "var(--forest)",
          marginBottom: "10px"
        }}
      >
        {isLogin ? "Welcome back" : "Start the streak"}
        <span style={{ color: "var(--forest)" }}>.</span>
      </h1>

      {/* Supporting Subtitle (max 2 lines) */}
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "0.9375rem",
          lineHeight: 1.5,
          color: "var(--forest-ink)",
          opacity: 0.8,
          marginBottom: "28px"
        }}
      >
        {isLogin
          ? "Log in to see your goals, your team and today's streak."
          : "Create your account to set a goal or start a project."}
      </p>

      {/* Form-level Error Alert (role="alert", aria-live="assertive") */}
      {error && (
        <div
          role="alert"
          aria-live="assertive"
          style={{
            backgroundColor: "var(--cream-2)",
            border: "1px solid var(--line)",
            borderLeft: "3.5px solid var(--error)",
            borderRadius: "10px",
            padding: "12px 14px",
            display: "flex",
            alignItems: "flex-start",
            gap: "10px",
            marginBottom: "20px"
          }}
        >
          <AlertCircle
            size={18}
            strokeWidth={2}
            color="var(--error)"
            style={{ flexShrink: 0, marginTop: "2px" }}
            aria-hidden="true"
          />
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.875rem",
              fontWeight: 500,
              color: "var(--error)",
              lineHeight: 1.4
            }}
          >
            {error}
          </span>
        </div>
      )}

      {/* Semantic Form */}
      <form
        onSubmit={handleSubmit}
        aria-label={isLogin ? "Sign in to GoalPod" : "Create GoalPod account"}
        style={{ display: "flex", flexDirection: "column", gap: "18px" }}
      >
        {/* Full Name (Signup only) */}
        {!isLogin && (
          <div>
            <label
              htmlFor="gp-auth-name"
              className="gp-mono"
              style={{
                display: "block",
                fontSize: "0.6875rem",
                color: "var(--forest-ink)",
                fontWeight: 700,
                marginBottom: "6px"
              }}
            >
              FULL NAME
            </label>
            <input
              id="gp-auth-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Priya Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="gp-auth-input"
            />
          </div>
        )}

        {/* Email Address */}
        <div>
          <label
            htmlFor="gp-auth-email"
            className="gp-mono"
            style={{
              display: "block",
              fontSize: "0.6875rem",
              color: "var(--forest-ink)",
              fontWeight: 700,
              marginBottom: "6px"
            }}
          >
            EMAIL ADDRESS
          </label>
          <input
            id="gp-auth-email"
            name="email"
            type="email"
            inputMode="email"
            required
            autoComplete="email"
            placeholder="you@domain.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="gp-auth-input"
          />
        </div>

        {/* Password */}
        <div>
          <div className="flex items-center justify-between" style={{ marginBottom: "6px" }}>
            <label
              htmlFor="gp-auth-password"
              className="gp-mono"
              style={{
                fontSize: "0.6875rem",
                color: "var(--forest-ink)",
                fontWeight: 700
              }}
            >
              PASSWORD
            </label>

            {isLogin && (
              <a
                href="#reset"
                className="text-xs font-semibold underline underline-offset-4 hover:opacity-80 transition-opacity"
                style={{ color: "var(--forest)" }}
              >
                Forgot password?
              </a>
            )}
          </div>

          <div style={{ position: "relative" }}>
            <input
              id="gp-auth-password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              autoComplete={isLogin ? "current-password" : "new-password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="gp-auth-input"
              style={{ paddingRight: "44px" }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              style={{
                position: "absolute",
                right: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                padding: "4px",
                color: "var(--forest)",
                opacity: 0.7,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Confirm Password (Signup only) */}
        {!isLogin && (
          <div>
            <label
              htmlFor="gp-auth-confirm-password"
              className="gp-mono"
              style={{
                display: "block",
                fontSize: "0.6875rem",
                color: "var(--forest-ink)",
                fontWeight: 700,
                marginBottom: "6px"
              }}
            >
              CONFIRM PASSWORD
            </label>
            <div style={{ position: "relative" }}>
              <input
                id="gp-auth-confirm-password"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                required
                autoComplete="new-password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="gp-auth-input"
                style={{ paddingRight: "44px" }}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                aria-pressed={showConfirmPassword}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  padding: "4px",
                  color: "var(--forest)",
                  opacity: 0.7,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                {showConfirmPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
              </button>
            </div>
          </div>
        )}

        {/* Checkbox Options (Remember me or Terms consent) */}
        <div style={{ paddingTop: "2px" }}>
          {isLogin ? (
            <label
              htmlFor="gp-auth-remember"
              className="flex items-center gap-2.5 text-xs text-[var(--forest-ink)] cursor-pointer select-none"
            >
              <input
                id="gp-auth-remember"
                name="rememberMe"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="gp-auth-checkbox"
              />
              <span style={{ fontWeight: 500 }}>Remember me on this device</span>
            </label>
          ) : (
            <label
              htmlFor="gp-auth-agree"
              className="flex items-start gap-2.5 text-xs text-[var(--forest-ink)] cursor-pointer select-none leading-relaxed"
            >
              <input
                id="gp-auth-agree"
                name="agreeTerms"
                type="checkbox"
                required
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="gp-auth-checkbox"
                style={{ marginTop: "2px" }}
              />
              <span style={{ fontWeight: 500 }}>
                I agree to the{" "}
                <a href="#terms" className="font-bold underline underline-offset-2" style={{ color: "var(--forest)" }}>
                  Terms
                </a>{" "}
                and{" "}
                <a href="#privacy" className="font-bold underline underline-offset-2" style={{ color: "var(--forest)" }}>
                  Privacy Policy
                </a>
                .
              </span>
            </label>
          )}
        </div>

        {/* Primary Submit Button */}
        <div style={{ paddingTop: "8px" }}>
          <button
            type="submit"
            disabled={loading}
            className="gp-auth-btn-primary"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" aria-hidden="true" />
                <span>{isLogin ? "Signing in..." : "Creating account..."}</span>
              </>
            ) : (
              <span>{isLogin ? "Log in" : "Create account"}</span>
            )}
          </button>
        </div>
      </form>

      {/* Switch Link Between Login & Signup */}
      <div
        className="text-center pt-6 border-t border-[var(--line)]"
        style={{ marginTop: "28px" }}
      >
        {isLogin ? (
          <p className="text-xs text-[var(--forest-ink)] m-0">
            New to GoalPod?{" "}
            <button
              type="button"
              onClick={() => handleModeSwitch("register")}
              className="font-bold underline underline-offset-4 cursor-pointer hover:opacity-85 transition-opacity"
              style={{
                color: "var(--forest)",
                background: "transparent",
                border: "none",
                padding: "2px 4px"
              }}
            >
              Create an account
            </button>
          </p>
        ) : (
          <p className="text-xs text-[var(--forest-ink)] m-0">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => handleModeSwitch("login")}
              className="font-bold underline underline-offset-4 cursor-pointer hover:opacity-85 transition-opacity"
              style={{
                color: "var(--forest)",
                background: "transparent",
                border: "none",
                padding: "2px 4px"
              }}
            >
              Log in
            </button>
          </p>
        )}
      </div>
    </AuthShell>
  );
}
