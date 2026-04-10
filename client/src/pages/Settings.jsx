// src/pages/Settings.jsx
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

export default function Settings() {
  const [mode, setMode] = useState("custom");
  const [primaryColor, setPrimaryColor] = useState("#2BADEE");
  const [surfaceBg, setSurfaceBg] = useState("#F6F7F8");
  const [saturation, setSaturation] = useState(85);
  const [textWeight, setTextWeight] = useState("medium");
  const [smartContrast, setSmartContrast] = useState(true);

  const handleGenerateColors = () => {
    alert(
      `Generating colors for:\nMode: ${mode}\nPrimary: ${primaryColor}\nSurface: ${surfaceBg}\nSaturation: ${saturation}%`
    );
  };

  const handleApplyProfile = () => {
    alert(
      `Applied profile:\nPrimary: ${primaryColor}\nSurface: ${surfaceBg}\nSmart contrast: ${smartContrast}`
    );
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100">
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
                <select
                  value={mode}
                  onChange={(e) => setMode(e.target.value)}
                  className="w-full appearance-none bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 pr-10 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all cursor-pointer"
                >
                  <option value="standard">Standard Vision</option>
                  <option value="protanopia">Protanopia (Red‑Blind)</option>
                  <option value="deuteranopia">Deuteranopia (Green‑Blind)</option>
                  <option value="tritanopia">Tritanopia (Blue‑Blind)</option>
                  <option value="custom">Custom AI Profile</option>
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
                    <div
                      className="size-10 rounded-lg swatch-shadow border border-white/20"
                      style={{ backgroundColor: primaryColor }}
                    ></div>
                    <input
                      type="text"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs font-mono focus:ring-1 focus:ring-primary outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">
                    Surface Background
                  </label>
                  <div className="flex items-center gap-2">
                    <div
                      className="size-10 rounded-lg swatch-shadow border border-slate-200 dark:border-slate-700"
                      style={{ backgroundColor: surfaceBg }}
                    ></div>
                    <input
                      type="text"
                      value={surfaceBg}
                      onChange={(e) => setSurfaceBg(e.target.value)}
                      className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs font-mono focus:ring-1 focus:ring-primary outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900">
          <button
            onClick={handleApplyProfile}
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-transform active:scale-95"
          >
            <span className="material-symbols-outlined text-xl">check_circle</span>
            Apply Profile
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Top Nav Bar Mockup */}
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-slate-500 text-sm mb-1">
                <a href="/settings" className="hover:text-primary transition-colors">
                  Settings
                </a>
                <span className="material-symbols-outlined text-xs">chevron_right</span>
                <span className="text-slate-900 dark:text-slate-100 font-medium">
                  Color Customization
                </span>
              </div>
              <h2 className="font-heading text-3xl font-extrabold text-slate-900 dark:text-white">
                Configure Your Vision Needs
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => alert("Help clicked")}
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              >
                <span className="material-symbols-outlined">help_outline</span>
              </button>
              <div className="size-10 rounded-full bg-slate-200 dark:bg-slate-700 border-2 border-white dark:border-slate-800 overflow-hidden">
                <img
                  alt="Profile"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgPDB3tIZjTP08kmqd4b2b10tvAXoUOALLAdxJoZXchSnlKt6p0eYqTzrXE1Wcl_6aNHy89Yv7s0cQV_FrA70Xp7ee_I-troxHb4GFFjpHKgzEEPpxU6pk1pe0rh9jxUiiJHy3JCTFdrTCvtI4av34nnBEttt8RF6TRnk116iqxR65mp14AY4is_vePL_E7emusn_n12WWyrZOQEGOvhxXlFPLUAQscY-m1BYQxJ0tmgm_copN0Ke7ScT9CJv1ohxEbo4ejbeHEIEl"
                  className="w-full h-full object-cover"
                  data-alt="User profile avatar placeholder"
                />
              </div>
            </div>
          </div>

          {/* AI Generation Section */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-100 dark:border-slate-800">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">auto_awesome</span>
                    <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white">
                      AI Color Generator
                    </h3>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 max-w-md">
                    Our neural engine analyzes your vision profile to generate high‑contrast, accessible palettes automatically.
                  </p>
                </div>
                <button
                  onClick={handleGenerateColors}
                  className="shrink-0 flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-slate-800 dark:hover:bg-slate-100 transition-all"
                >
                  <span className="material-symbols-outlined">magic_button</span>
                  Generate Accessible Colors
                </button>
              </div>
            </div>
            <div className="p-8 bg-slate-50/50 dark:bg-slate-800/30">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-1">
                  <span className="size-2 rounded-full bg-primary animate-pulse"></span>
                  <span className="size-2 rounded-full bg-primary/60"></span>
                  <span className="size-2 rounded-full bg-primary/30"></span>
                </div>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  AI is analyzing contrast for AA/AAA standards...
                </p>
              </div>

              {/* Swatch Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { bg: "#1E293B", fg: "#38BDF8", label: "#38BDF8", ratio: "AAA 7.4:1" },
                  { bg: "#F8FAFC", fg: "#0F172A", label: "#0F172A", ratio: "AAA 21:1" },
                  { bg: "#EEF2FF", fg: "#4F46E5", label: "#4F46E5", ratio: "AA 4.8:1" },
                  { bg: "#F0FDF4", fg: "#166534", label: "#166534", ratio: "AAA 8.2:1" },
                ].map((swatch, i) => (
                  <div
                    key={i}
                    onClick={() => {
                      alert(`Applied swatch: ${swatch.label} (${swatch.ratio})`);
                      setPrimaryColor(swatch.fg);
                    }}
                    className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 group cursor-pointer hover:border-primary transition-all"
                  >
                    <div
                      className="aspect-video rounded-lg mb-3 flex items-center justify-center gap-2 p-4"
                      style={{ backgroundColor: swatch.bg }}
                    >
                      <div
                        className="size-8 rounded-full"
                        style={{ backgroundColor: swatch.fg }}
                      ></div>
                      <div className="h-2 flex-1 rounded-full bg-slate-700"></div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-slate-400">
                        {swatch.label}
                      </span>
                      <div className="flex items-center gap-1 text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                        <span className="material-symbols-outlined text-[12px]">verified</span>
                        {swatch.ratio}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Preview Area */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="font-heading font-bold text-lg text-slate-800 dark:text-slate-200">
                Live Web Preview
              </h4>
              <div className="relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 h-80 overflow-hidden">
                <div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 pointer-events-none"
                  style={{ backgroundColor: primaryColor }}
                ></div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                    <div className="size-3 rounded-full bg-red-400"></div>
                    <div className="size-3 rounded-full bg-amber-400"></div>
                    <div className="size-3 rounded-full bg-emerald-400"></div>
                    <div className="ml-4 h-4 w-32 bg-slate-100 dark:bg-slate-800 rounded"></div>
                  </div>
                  <div className="space-y-3">
                    <button
                      onClick={() => alert("Primary button clicked in preview")}
                      className="h-8 w-3/4 bg-primary rounded-lg flex items-center justify-center text-white font-medium"
                      style={{ backgroundColor: primaryColor }}
                    >
                      Action
                    </button>
                    <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded"></div>
                    <div className="h-4 w-5/6 bg-slate-100 dark:bg-slate-800 rounded"></div>
                    <div className="flex gap-2 pt-4">
                      <button
                        onClick={() => alert("Primary CTA clicked")}
                        className="h-10 w-24 rounded-lg flex items-center justify-center text-white font-medium"
                        style={{ backgroundColor: primaryColor }}
                      >
                        Go
                      </button>
                      <button
                        onClick={() => alert("Secondary button clicked")}
                        className="h-10 w-24 border border-slate-200 dark:border-slate-700 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-300 font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-emerald-400">
                    visibility
                  </span>
                  High Visibility Mode Active
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-heading font-bold text-lg text-slate-800 dark:text-slate-200">
                Advanced Adjustments
              </h4>
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
                {/* Saturation Intensity */}
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <label className="font-medium text-slate-700 dark:text-slate-300">
                      Saturation Intensity
                    </label>
                    <span className="text-primary font-bold">{saturation}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={saturation}
                    onChange={(e) => setSaturation(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                </div>

                {/* Text Weight Enhancement */}
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <label className="font-medium text-slate-700 dark:text-slate-300">
                      Text Weight Enhancement
                    </label>
                    <span className="text-primary font-bold capitalize">{textWeight}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {["regular", "medium", "bold"].map((weight) => (
                      <button
                        key={weight}
                        onClick={() => setTextWeight(weight)}
                        className={`py-2 border rounded-lg text-xs font-medium ${
                          textWeight === weight
                            ? "border-2 border-primary bg-primary/5 text-primary font-bold"
                            : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-primary"
                        }`}
                      >
                        {weight === "regular" ? "Regular" : weight.charAt(0).toUpperCase() + weight.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Smart Contrast Engine */}
                <div className="flex items-center justify-between p-4 bg-primary/5 rounded-xl border border-primary/20">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">analytics</span>
                    <div className="text-xs">
                      <p className="font-bold text-slate-800 dark:text-white">
                        Smart Contrast Engine
                      </p>
                      <p className="text-slate-500">Auto‑corrects low contrast text</p>
                    </div>
                  </div>
                  <div
                    onClick={() => setSmartContrast((prev) => !prev)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full cursor-pointer transition-colors ${
                      smartContrast ? "bg-primary" : "bg-slate-300 dark:bg-slate-600"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 rounded-full bg-white transition transform ${
                        smartContrast ? "translate-x-6" : "translate-x-1"
                      }`}
                    ></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
