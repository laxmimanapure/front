import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, ArrowRight, LogOut, User, Menu, X } from "lucide-react";
import type { UserProfile } from "../services/auth";

interface NavbarProps {
  onNavigate: (view: "landing" | "login" | "register") => void;
  currentView: "landing" | "login" | "register";
  user: UserProfile | null;
  onLogout: () => void;
}

export default function Navbar({ onNavigate, currentView, user, onLogout }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavLink = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    onNavigate("landing");
    setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }, 50);
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || currentView !== "landing" || mobileMenuOpen
          ? "glass-nav py-3 shadow-[0_2px_20px_-10px_rgba(124,58,237,0.08)]" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a 
          href="#landing" 
          onClick={(e) => { e.preventDefault(); onNavigate("landing"); setMobileMenuOpen(false); }} 
          className="flex items-center gap-2.5 group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-400 flex items-center justify-center text-white shadow-md shadow-purple-500/20 group-hover:scale-105 transition-transform duration-300">
            <Target className="w-5 h-5 text-white" />
          </div>
          <span className="font-heading font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
            Goal<span className="text-purple-600">Pod</span>
          </span>
        </a>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-1.5">
          {[
            { name: "Home", href: "#landing" },
            { name: "Features", href: "#features" },
            { name: "How It Works", href: "#how-it-works" },
            { name: "Preview", href: "#product-preview" }
          ].map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => {
                if (item.href.startsWith("#")) {
                  handleNavLink(e, item.href);
                }
              }}
              className="px-3 py-1.8 text-[13px] font-bold text-slate-500 dark:text-slate-455 hover:text-purple-600 dark:hover:text-purple-400 transition-colors duration-200 rounded-xl hover:bg-slate-50/60 dark:hover:bg-slate-900/60 shrink-0"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Buttons / User Session Profile & Hamburger Toggle */}
        <div className="flex items-center gap-2.5">
          {user ? (
            <div className="flex items-center gap-2.5">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-purple-50 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900 text-purple-800 dark:text-purple-400 rounded-xl">
                <User className="w-4 h-4 text-purple-600" />
                <span className="text-[13px] font-bold">{user.name}</span>
              </div>
              <button
                onClick={onLogout}
                className="hidden sm:flex items-center gap-1 text-[13px] font-semibold text-slate-500 dark:text-slate-450 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-slate-200 dark:border-slate-800 px-3.5 py-1.8 rounded-xl transition-all duration-200 cursor-pointer bg-white dark:bg-slate-900 shadow-xs"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2.5">
              <button
                onClick={() => onNavigate("login")}
                className="text-[13.5px] font-bold text-slate-650 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 border border-slate-200 dark:border-slate-800 px-4.5 py-2 rounded-xl transition-colors duration-200 bg-white dark:bg-slate-900 cursor-pointer shadow-xs"
              >
                Log in
              </button>
              <button
                onClick={() => onNavigate("register")}
                className="group relative flex items-center gap-1.5 px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-[13.5px] font-bold transition-all duration-300 shadow-sm shadow-purple-500/10 hover:shadow-purple-500/20 hover:scale-[1.02] cursor-pointer"
              >
                Get Started
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          )}

          {/* Hamburger button (Mobile only) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 md:hidden text-slate-500 hover:text-slate-800 dark:hover:text-slate-300 rounded-xl hover:bg-slate-100/50 dark:hover:bg-slate-800/40 focus:outline-none transition-all duration-200 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5.5 h-5.5" /> : <Menu className="w-5.5 h-5.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="absolute top-full left-0 right-0 md:hidden border-t border-slate-200/55 dark:border-slate-800/40 bg-[#FCF7F2]/95 dark:bg-slate-900/95 backdrop-blur-md overflow-y-auto max-h-[85vh] shadow-xl"
          >
            <div className="flex flex-col gap-1 p-4">
              {[
                { name: "Home", href: "#landing" },
                { name: "Features", href: "#features" },
                { name: "How It Works", href: "#how-it-works" },
                { name: "Preview", href: "#product-preview" }
              ].map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    if (item.href.startsWith("#")) {
                      handleNavLink(e, item.href);
                    }
                  }}
                  className="px-4 py-3 text-[13.5px] font-bold text-slate-650 dark:text-slate-400 hover:text-purple-650 dark:hover:text-purple-400 hover:bg-slate-105/10 dark:hover:bg-slate-800/20 rounded-xl transition-all"
                >
                  {item.name}
                </a>
              ))}
              
              {/* Mobile CTA section */}
              <div className="flex flex-col gap-2 pt-4 mt-2 border-t border-slate-200/55 dark:border-slate-800/40 sm:hidden">
                {user ? (
                  <>
                    <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900/40 text-purple-800 dark:text-purple-400 rounded-xl">
                      <User className="w-4 h-4 text-purple-600" />
                      <span className="text-[13px] font-bold">{user.name}</span>
                    </div>
                    <button
                      onClick={() => { setMobileMenuOpen(false); onLogout(); }}
                      className="flex items-center justify-center gap-1.5 py-3 border border-slate-200 dark:border-slate-800 rounded-xl text-[13px] font-bold text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-all cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => { setMobileMenuOpen(false); onNavigate("login"); }}
                      className="py-3 text-[13.5px] font-bold text-slate-650 dark:text-slate-405 hover:text-purple-600 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 cursor-pointer shadow-xs"
                    >
                      Log in
                    </button>
                    <button
                      onClick={() => { setMobileMenuOpen(false); onNavigate("register"); }}
                      className="py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-[13.5px] font-bold shadow-sm transition-all cursor-pointer text-center"
                    >
                      Get Started
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
