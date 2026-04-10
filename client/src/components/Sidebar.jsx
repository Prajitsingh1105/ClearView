import React from "react";

export default function Sidebar() {
  return (
    <aside className="w-80 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col shrink-0">
      <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
        <div className="bg-primary p-2 rounded-lg text-white">
          <span className="material-symbols-outlined block">palette</span>
        </div>
        <h1 className="font-heading font-bold text-xl tracking-tight text-slate-800 dark:text-white">
          Recolor AI
        </h1>
      </div>
      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        <div className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Main Menu
        </div>
        <a
          href="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          <span className="material-symbols-outlined">dashboard</span>
          <span className="font-medium">Dashboard</span>
        </a>
        <a
          href="/settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary font-semibold"
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="font-medium">Settings & Colors</span>
        </a>

        <div className="pt-6 px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Vision Profile
        </div>

        <div className="px-3 space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Accessibility Mode
            </label>
            <div className="relative group">
              <select className="w-full appearance-none bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 pr-10 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all cursor-pointer">
                <option>Standard Vision</option>
                <option>Protanopia (Red‑Blind)</option>
                <option>Deuteranopia (Green‑Blind)</option>
                <option>Tritanopia (Blue‑Blind)</option>
                <option selected>Custom AI Profile</option>
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                expand_more
              </span>
            </div>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-sm text-slate-800 dark:text-slate-200 uppercase tracking-tight">
                Manual Swatches
              </h3>
              <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded-full font-bold">
                CUSTOM
              </span>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">
                  Primary Action Color
                </label>
                <div className="flex items-center gap-2">
                  <div className="size-10 rounded-lg bg-primary swatch-shadow border border-white/20"></div>
                  <input
                    type="text"
                    value="#2BADEE"
                    className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs font-mono focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">
                  Surface Background
                </label>
                <div className="flex items-center gap-2">
                  <div className="size-10 rounded-lg bg-slate-100 swatch-shadow border border-slate-200 dark:border-slate-700"></div>
                  <input
                    type="text"
                    value="#F6F7F8"
                    className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs font-mono focus:ring-1 focus:ring-primary outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
      <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900">
        <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-transform active:scale-95">
          <span className="material-symbols-outlined text-xl">check_circle</span>
          Apply Profile
        </button>
      </div>
    </aside>
  );
}
