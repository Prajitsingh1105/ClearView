// src/components/Header.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-4 lg:px-12">
      <div className="flex items-center gap-3">
        <div className="bg-primary p-2 rounded-lg text-white">
          <span className="material-symbols-outlined block">visibility</span>
        </div>
        <div>
          <h1 className="text-lg font-bold leading-tight tracking-tight">
            Accessible Web Recolor
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            AI‑driven accessibility tools
          </p>
        </div>
      </div>
      <nav className="hidden md:flex items-center gap-8">
        <button
          onClick={() => navigate("/")}
          className="text-sm font-medium hover:text-primary transition-colors"
        >
          Dashboard
        </button>
        <button
          onClick={() => alert("History page not implemented yet")}
          className="text-sm font-medium hover:text-primary transition-colors"
        >
          History
        </button>
        <button
          onClick={() => navigate("/settings")}
          className="text-sm font-medium hover:text-primary transition-colors"
        >
          Settings
        </button>
        <button
          onClick={() => alert("Upgrade Pro clicked")}
          className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-bold shadow-sm hover:shadow-md transition-all"
        >
          Upgrade Pro
        </button>
        <div
          className="size-10 rounded-full bg-slate-200 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 overflow-hidden"
          style={{
            backgroundImage:
              "url(https://lh3.googleusercontent.com/aida-public/AB6AXuCP1JbUj52eahzvnb4cNLmm6YvzTwkia-V5iANhGhOC3vMpjbv5ltq1Zo4KWu_0vpAcRrWNopX3FKnqRfRwpOT-RTCBYWpfLtzknCnBw0nwtzv08WuQEnzkJt7YNpKj-TAMiJa1AW8RD1z1cRsja6xBq5M9sRQiOgNvHFrmVc8z6DmGdsNQAWoFKFB0LlR0T4IWs6qsRpPRlPcnNzV6nMbqw_vOe6api1WeN3szWsKcdSsNUUgIg7-QctGrdz2ZCZPhTVUorNHmXMsQ)",
            backgroundSize: "cover",
          }}
          data-alt="User profile avatar placeholder"
        />
      </nav>
    </header>
  );
}
