import React from "react";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 dark:border-slate-800 py-12 bg-white dark:bg-slate-900">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">visibility</span>
          <span className="font-bold">Accessible Web Recolor</span>
        </div>
        <div className="flex gap-10 text-sm font-medium text-slate-500 dark:text-slate-400">
          <a href="#" className="hover:text-primary transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Terms of Service
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Documentation
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            Contact
          </a>
        </div>
        <div className="text-xs text-slate-400">
          © 2024 Accessible Web Tool. Built for everyone.
        </div>
      </div>
    </footer>
  );
}
