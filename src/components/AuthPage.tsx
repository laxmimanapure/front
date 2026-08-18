import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, AlertCircle, Loader2 } from "lucide-react";
import { authService } from "../services/auth";
import type { UserProfile } from "../services/auth";

interface AuthPageProps {
  initialMode: "login" | "register";
  onNavigate: (view: "landing" | "login" | "register") => void;
  onAuthSuccess: (user: UserProfile) => void;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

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

  // Capture OAuth callback errors from the query string
  useState(() => {
    const params = new URLSearchParams(window.location.search);
    const urlErr = params.get("error");
    if (urlErr) {
      setError(decodeURIComponent(urlErr));
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  });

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
      setError(err.message || "An authentication error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleModeSwitch = (newMode: "login" | "register") => {
    setMode(newMode);
    setError(null);
    setEmail("");
    setPassword("");
    setName("");
  };

  return (
    <div className="min-h-screen pt-24 pb-16 flex items-center justify-center relative bg-noise px-6">
      
      {/* Background glow and grids */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-60" />
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-purple-200/25 rounded-full blur-[100px] animate-float-slow" />
        <div className="absolute bottom-1/4 right-1/3 w-[450px] h-[450px] bg-cyan-200/20 rounded-full blur-[90px] animate-float" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-[460px] bg-white border border-slate-200/80 p-5 xs:p-7 md:p-10 rounded-3xl shadow-[0_25px_50px_-12px_rgba(124,58,237,0.06)] relative"
      >
        {/* Toggle header */}
        <div className="text-center mb-8">
          <h2 className="text-[28px] font-heading font-extrabold text-slate-900 tracking-tight">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </h2>
          <p className="text-slate-500 text-[14px] mt-2">
            {mode === "login" 
              ? "Sign in to keep tracking your goals." 
              : "Join a Pod and start building habits with AI."
            }
          </p>
        </div>

        {/* Error Alert Display */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              className="mb-6 p-4.5 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3 text-[13px] text-rose-700 font-medium overflow-hidden"
            >
              <AlertCircle className="w-4.5 h-4.5 text-rose-500 shrink-0 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>



        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <AnimatePresence mode="wait">
            {mode === "register" && (
              <motion.div
                key="name-field"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="relative"
              >
                <label className="text-[12px] font-bold text-slate-500 uppercase tracking-wider mb-2 block">Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-[13.5px] focus:outline-none focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-500/5 transition-all duration-300"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative">
            <label className="text-[12px] font-bold text-slate-500 uppercase tracking-wider mb-2 block">Email address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
              <input
                type="email"
                required
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-[13.5px] focus:outline-none focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-500/5 transition-all duration-300"
              />
            </div>
          </div>

          <div className="relative">
            <div className="flex justify-between items-center mb-2">
              <label className="text-[12px] font-bold text-slate-500 uppercase tracking-wider block">Password</label>
              {mode === "login" && (
                <a href="#reset" className="text-[11.5px] font-bold text-purple-600 hover:text-purple-700 transition-colors">
                  Forgot password?
                </a>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
              <input
                type={showPassword ? "text" : "password"}
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-3 pl-10 pr-10 text-[13.5px] focus:outline-none focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-500/5 transition-all duration-300"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600 transition-colors"
              >
                {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {mode === "register" && (
              <motion.div
                key="confirm-password-field"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="relative"
              >
                <label className="text-[12px] font-bold text-slate-500 uppercase tracking-wider mb-2 block">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-slate-50/50 border border-slate-200 rounded-xl py-3 pl-10 pr-10 text-[13.5px] focus:outline-none focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-500/5 transition-all duration-300"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Checks */}
          <div className="flex items-center justify-between pt-2">
            {mode === "login" ? (
              <label className="flex items-center gap-2 text-[12.5px] text-slate-500 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-purple-600 focus:ring-purple-500/20"
                />
                Remember me
              </label>
            ) : (
              <label className="flex items-start gap-2.5 text-[12.5px] text-slate-500 cursor-pointer select-none leading-relaxed">
                <input
                  type="checkbox"
                  required
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="rounded border-slate-300 text-purple-600 focus:ring-purple-500/20 mt-1"
                />
                <span>
                  I agree to the{" "}
                  <a href="#terms" className="font-bold text-slate-700 hover:underline">Terms</a>
                  {" "}and{" "}
                  <a href="#privacy" className="font-bold text-slate-700 hover:underline">Privacy Policy</a>.
                </span>
              </label>
            )}
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-slate-900 hover:bg-purple-600 text-white rounded-xl text-[14px] font-bold transition-all duration-300 shadow-md shadow-slate-900/10 hover:shadow-purple-500/20 hover:scale-[1.01] cursor-pointer disabled:opacity-75 disabled:pointer-events-none"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4.5 h-4.5 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <span>{mode === "login" ? "Sign In" : "Create Account"}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Footer switch link */}
        <div className="text-center mt-8 pt-6 border-t border-slate-100 text-[13.5px] text-slate-500">
          {mode === "login" ? (
            <span>
              Don't have an account?{" "}
              <button 
                onClick={() => handleModeSwitch("register")}
                className="font-bold text-purple-600 hover:text-purple-700 transition-colors cursor-pointer"
              >
                Sign up
              </button>
            </span>
          ) : (
            <span>
              Already have an account?{" "}
              <button 
                onClick={() => handleModeSwitch("login")}
                className="font-bold text-purple-600 hover:text-purple-700 transition-colors cursor-pointer"
              >
                Log in
              </button>
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
}
