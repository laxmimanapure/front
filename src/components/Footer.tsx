import { Target, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200/60 dark:border-slate-900 pt-20 pb-12 relative overflow-hidden">
      
      {/* Light glow */}
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-purple-100/10 dark:bg-purple-950/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          
          {/* Logo & Brand Details (2 columns on lg) */}
          <div className="lg:col-span-2 space-y-5.5">
            <a href="#" className="flex items-center gap-2.5">
              <div className="w-8.5 h-8.5 rounded-lg bg-gradient-to-tr from-purple-600 to-cyan-400 flex items-center justify-center text-white shadow-sm shadow-purple-500/20">
                <Target className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="font-heading font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                Goal<span className="text-purple-600">Pod</span>
              </span>
            </a>
            <p className="text-slate-500 dark:text-slate-400 text-[13.5px] leading-relaxed max-w-[280px]">
              The premium, AI-powered social accountability and project management workspace.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 dark:text-slate-500 hover:text-purple-600 transition-colors" aria-label="Twitter">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" className="text-slate-400 dark:text-slate-500 hover:text-purple-600 transition-colors" aria-label="GitHub">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-slate-400 dark:text-slate-500 hover:text-purple-600 transition-colors" aria-label="LinkedIn">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links Column 1: Company */}
          <div className="space-y-4">
            <h4 className="text-[12px] font-extrabold uppercase tracking-widest text-slate-450">Company</h4>
            <ul className="space-y-2.5">
              {["About Us", "Careers", "Blog", "Press Kits", "Security"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-[13.5px] text-slate-500 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 2: Product */}
          <div className="space-y-4">
            <h4 className="text-[12px] font-extrabold uppercase tracking-widest text-slate-455">Product</h4>
            <ul className="space-y-2.5">
              {["Goal Mode", "Project Mode", "AI Coach", "Analytics", "Features"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-[13.5px] text-slate-500 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 3: Resources */}
          <div className="space-y-4">
            <h4 className="text-[12px] font-extrabold uppercase tracking-widest text-slate-455">Resources</h4>
            <ul className="space-y-2.5">
              {["Help Center", "Guides", "Developer API", "Status Page", "Privacy"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-[13.5px] text-slate-500 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Input (1 column on lg) */}
          <div className="space-y-4">
            <h4 className="text-[12px] font-extrabold uppercase tracking-widest text-slate-455">Newsletter</h4>
            <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed">
              Stay updated with fresh productivity guides.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="relative">
              <input
                type="email"
                placeholder="Enter email"
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-[13px] focus:outline-none focus:border-purple-500 focus:bg-white dark:focus:bg-slate-950 focus:ring-4 focus:ring-purple-500/5 dark:text-white transition-all duration-300 pr-10"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bottom-1.5 w-7.5 h-7.5 bg-slate-900 dark:bg-purple-600 text-white rounded-lg flex items-center justify-center hover:bg-purple-600 dark:hover:bg-purple-700 hover:scale-105 transition-all duration-200 cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-100 dark:border-slate-900 flex flex-col md:flex-row items-center justify-between text-[13px] text-slate-400 dark:text-slate-500">
          <span>&copy; {new Date().getFullYear()} GoalPod Inc. All rights reserved.</span>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Cookies</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
