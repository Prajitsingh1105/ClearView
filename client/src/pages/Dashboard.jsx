// src/pages/Dashboard.jsx
import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Dashboard() {
  const [visionProfile, setVisionProfile] = useState("protanopia");
  const [intensity, setIntensity] = useState(75);
  const [contrastBoost, setContrastBoost] = useState("high");
  const [url, setUrl] = useState("https://dash-sample.ai/analytics");

  const handleLoadWebsite = () => {
    if (!url) return;
    alert(`Loading website: ${url}`);
    // Later you can call an API here
  };

  return (
    <>
      <Header />
      <main className="max-w-[1440px] mx-auto p-6 lg:p-12">
        {/* URL Input */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white mb-2">
              Dashboard & Preview
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">
              Enter a URL to preview and recolor any website using our specialized AI vision models.
            </p>
          </div>
          <div className="flex-1 max-w-2xl">
            <div className="flex w-full items-stretch rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-800">
              <div className="flex items-center px-4 bg-white dark:bg-slate-900 text-slate-400">
                <span className="material-symbols-outlined">link</span>
              </div>
              <input
                type="text"
                placeholder="Enter website URL (e.g., https://example.com)"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="flex-1 border-none bg-white dark:bg-slate-900 focus:ring-0 px-2 py-4 text-slate-900 dark:text-white placeholder:text-slate-400"
              />
              <button
                onClick={handleLoadWebsite}
                className="bg-primary text-white px-8 py-4 font-bold hover:bg-primary/90 transition-colors"
              >
                Load Website
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sidebar: Control Panel (4 cols) */}
          <aside className="lg:col-span-4 flex flex-col gap-6 bg-white dark:bg-slate-900 p-8 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
            {/* Vision Profile */}
            <div>
              <h3 className="text-lg font-bold mb-1">Vision Profile</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                Select the type of color blindness to simulate and correct for.
              </p>
              <div className="grid gap-2">
                {[
                  { id: "protanopia", name: "Protanopia", desc: "Red‑Weakness" },
                  { id: "deuteranopia", name: "Deuteranopia", desc: "Green‑Weakness" },
                  { id: "tritanopia", name: "Tritanopia", desc: "Blue‑Weakness" },
                  { id: "achromatopsia", name: "Achromatopsia", desc: "Total Color Blindness" },
                ].map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setVisionProfile(p.id)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors ${
                      visionProfile === p.id
                        ? "border-2 border-primary bg-primary/5"
                        : "border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined ${
                        visionProfile === p.id ? "text-primary filled-icon" : "text-slate-400"
                      }`}
                    >
                      {p.id === "achromatopsia" ? "tonality" : "visibility"}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{p.name}</p>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider">
                        {p.desc}
                      </p>
                    </div>
                    {visionProfile === p.id && (
                      <span className="material-symbols-outlined text-primary">check_circle</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="h-px bg-slate-100 dark:bg-slate-800 w-full"></div>

            {/* AI Customization */}
            <div>
              <h3 className="text-lg font-bold mb-4">AI Customization</h3>
              <div className="space-y-6">
                {/* Recoloring Intensity */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium">Recoloring Intensity</label>
                    <span className="text-xs font-bold text-primary">{intensity}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full relative">
                    <div
                      className="absolute inset-y-0 left-0 bg-primary rounded-full"
                      style={{ width: `${intensity}%` }}
                    ></div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={intensity}
                      onChange={(e) => setIntensity(Number(e.target.value))}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div
                      className="absolute top-1/2 left-[75%] -translate-y-1/2 -translate-x-1/2 size-4 bg-white border-2 border-primary rounded-full shadow-sm"
                      style={{ left: `calc(${intensity}% - 8px)` }}
                    ></div>
                  </div>
                </div>

                {/* Contrast Boost */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium">Contrast Boost</label>
                    <span className="text-xs font-bold text-primary capitalize">
                      {contrastBoost}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {["low", "med", "high"].map((level) => (
                      <button
                        key={level}
                        onClick={() => setContrastBoost(level)}
                        className={`py-2 text-xs font-bold rounded-lg ${
                          contrastBoost === level
                            ? "border-2 border-primary bg-primary/10 text-primary"
                            : "border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                        }`}
                      >
                        {level === "med" ? "Med" : level.charAt(0).toUpperCase() + level.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => alert("AI theme generated for: " + visionProfile)}
              className="mt-4 w-full bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
            >
              <span className="material-symbols-outlined">auto_awesome</span>
              AI Generate Theme
            </button>
          </aside>

          {/* Right: Preview Area (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  Previewing:
                </span>
                <span className="bg-slate-200 dark:bg-slate-800 px-3 py-1 rounded text-xs font-medium text-slate-600 dark:text-slate-300">
                  {url || "No URL loaded"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => alert("Refreshed preview")}
                  className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined">refresh</span>
                </button>
                <button
                  onClick={() => navigator.clipboard.writeText(url)}
                  className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined">share</span>
                </button>
                <button
                  onClick={() =>
                    alert(
                      `Exporting theme for:\nURL: ${url}\nVision: ${visionProfile}\nIntensity: ${intensity}%\nContrast: ${contrastBoost}`
                    )
                  }
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm hover:border-primary transition-all"
                >
                  <span className="material-symbols-outlined text-sm">download</span>
                  Export Theme
                </button>
              </div>
            </div>

            {/* Mock Browser Window */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden flex flex-col min-h-[700px]">
              {/* Browser Chrome */}
              <div className="bg-slate-50 dark:bg-slate-800/50 px-4 py-3 flex items-center gap-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-1.5">
                  <div className="size-3 rounded-full bg-red-400"></div>
                  <div className="size-3 rounded-full bg-amber-400"></div>
                  <div className="size-3 rounded-full bg-emerald-400"></div>
                </div>
                <div className="flex items-center gap-2 text-slate-400 ml-4">
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </div>
                <div className="flex-1 bg-white dark:bg-slate-900 rounded-md border border-slate-200 dark:border-slate-800 px-3 py-1.5 flex items-center gap-2">
                  <span className="material-symbols-outlined text-slate-400 text-sm">lock</span>
                  <span className="text-xs text-slate-500 overflow-hidden truncate">{url}</span>
                </div>
                <span className="material-symbols-outlined text-slate-400 text-sm">add</span>
              </div>

              {/* Browser Content (Mock) */}
              <div className="flex-1 p-8 bg-[#fdfdfd] dark:bg-slate-900 relative">
                <div className="max-w-4xl mx-auto space-y-8 opacity-90">
                  {/* Website Header */}
                  <div className="flex items-center justify-between">
                    <div className="h-6 w-32 bg-primary/20 rounded-full"></div>
                    <div className="flex gap-4">
                      <div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded"></div>
                      <div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded"></div>
                      <div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded"></div>
                    </div>
                  </div>

                  {/* Hero Section */}
                  <div className="grid grid-cols-2 gap-8 py-10">
                    <div className="space-y-4">
                      <div className="h-10 w-full bg-primary/30 rounded-lg"></div>
                      <div className="h-10 w-2/3 bg-primary/30 rounded-lg"></div>
                      <div className="space-y-2 pt-4">
                        <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded"></div>
                        <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded"></div>
                        <div className="h-4 w-1/2 bg-slate-100 dark:bg-slate-800 rounded"></div>
                      </div>
                      <button
                        onClick={() => alert("Primary button clicked")}
                        className="h-12 w-40 bg-primary rounded-lg mt-6 flex items-center justify-center text-white font-medium"
                      >
                        Get Started
                      </button>
                    </div>
                    <div className="rounded-xl bg-slate-100 dark:bg-slate-800 h-64 flex items-center justify-center p-6">
                      <div className="w-full h-full rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600 flex flex-col items-center justify-center gap-2">
                        <span className="material-symbols-outlined text-4xl text-slate-300">
                          bar_chart
                        </span>
                        <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                          Recolored Chart Preview
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Cards Section */}
                  <div className="grid grid-cols-3 gap-6">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        onClick={() => alert(`Card ${i} clicked`)}
                        className="p-6 rounded-xl border border-primary/20 bg-primary/5 flex flex-col gap-3 cursor-pointer hover:bg-primary/10 transition-colors"
                      >
                        <div className="size-10 rounded-lg bg-primary/20"></div>
                        <div className="h-4 w-20 bg-primary/40 rounded"></div>
                        <div className="h-3 w-full bg-slate-200 dark:bg-slate-800 rounded"></div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Before/After Split Line Overlay */}
                <div className="absolute inset-y-0 left-1/2 w-0.5 bg-primary/40 flex flex-col items-center">
                  <div className="mt-40 size-10 rounded-full bg-primary text-white flex items-center justify-center shadow-lg cursor-ew-resize">
                    <span className="material-symbols-outlined">unfold_more</span>
                  </div>
                  <div className="absolute top-4 left-4 bg-white/80 dark:bg-slate-900/80 px-2 py-1 rounded text-[10px] font-bold text-slate-400 border border-slate-200 dark:border-slate-800 uppercase tracking-tighter">
                    Original
                  </div>
                  <div className="absolute top-4 right-4 bg-primary/10 px-2 py-1 rounded text-[10px] font-bold text-primary border border-primary/20 uppercase tracking-tighter">
                    AI Recolored
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* How it works banner */}
        <section className="mt-16 bg-white dark:bg-slate-900 rounded-2xl p-10 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 space-y-4">
            <h3 className="text-2xl font-bold">How the recoloring engine works</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Our engine uses a deep‑learning model trained on millions of color combinations that maximize contrast for specific vision profiles. It doesn't just swap colors; it balances luminance and saturation to preserve the intended design feel while ensuring accessibility.
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">done_all</span>
                <span className="text-sm font-medium">WCAG AAA Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">done_all</span>
                <span className="text-sm font-medium">Preserves Contrast</span>
              </div>
            </div>
          </div>
          <div className="size-48 bg-primary/10 rounded-full flex items-center justify-center relative">
            <span className="material-symbols-outlined text-6xl text-primary animate-pulse">
              settings_suggest
            </span>
            <div className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
              Active
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
