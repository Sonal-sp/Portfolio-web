"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Github, Globe, MapPin, Sparkles, Volume2, VolumeX, Menu, X, Compass } from "lucide-react";

interface Props {
  viewMode: "orbit" | "street" | "building";
  onViewModeChange: (mode: "orbit" | "street" | "building") => void;
  activeBuildingId: string | null;
  onSelectBuilding: (buildingId: string) => void;
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
}

export const CityNavigation: React.FC<Props> = ({
  viewMode,
  onViewModeChange,
  activeBuildingId,
  onSelectBuilding,
  isAudioPlaying,
  onToggleAudio,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const buildingIcons: Record<string, string> = {
    "curiosity-house": "🏡",
    "museum-of-curiosity": "🏛️",
    "editorial-studio": "✍️",
    "discovery-lab": "🔬",
    "post-office": "📮",
  };

  return (
    <>
      {/* Top Floating Pastel Navigation Bar */}
      <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          {/* Brand Logo & Tagline */}
          <div className="pointer-events-auto pastel-card px-4 py-2.5 rounded-2xl flex items-center gap-3 shadow-md border border-white/90">
            <button
              onClick={() => {
                onViewModeChange("orbit");
                onSelectBuilding("");
              }}
              className="text-left group flex items-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center font-display font-bold text-xs shadow-sm group-hover:scale-105 transition-transform">
                SP
              </div>
              <div>
                <h1 className="font-display font-bold text-xs sm:text-sm text-slate-900 leading-none">
                  Sonal Parmar
                </h1>
                <span className="font-mono text-[9px] text-purple-700 font-semibold tracking-wide block mt-0.5">
                  A WORLD BUILT BY CURIOSITY
                </span>
              </div>
            </button>
          </div>

          {/* Center Building Quick Selector (Desktop) */}
          <nav className="pointer-events-auto hidden md:flex items-center gap-1.5 pastel-card px-3 py-1.5 rounded-2xl shadow-md border border-white/90">
            {PORTFOLIO_DATA.cityBuildings.map((b) => {
              const isActive = activeBuildingId === b.id;
              return (
                <button
                  key={b.id}
                  onClick={() => {
                    onSelectBuilding(b.id);
                    onViewModeChange("building");
                  }}
                  className={`px-3 py-1.5 rounded-xl font-display text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    isActive
                      ? "bg-purple-600 text-white shadow-sm shadow-purple-500/25"
                      : "text-slate-600 hover:text-purple-700 hover:bg-slate-100/70"
                  }`}
                >
                  <span>{buildingIcons[b.id] || "📍"}</span>
                  <span>{b.name.replace("The ", "")}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Tools (Orbit Toggle, Audio, GitHub) */}
          <div className="pointer-events-auto flex items-center gap-2">
            {/* View Mode Toggle: Orbit vs Street */}
            <button
              onClick={() => {
                onViewModeChange(viewMode === "orbit" ? "street" : "orbit");
                if (viewMode === "orbit") onSelectBuilding("");
              }}
              className="pastel-card px-3.5 py-2 rounded-2xl flex items-center gap-2 font-mono text-[11px] font-semibold text-slate-700 hover:text-purple-700 shadow-md border border-white/90 transition-all active:scale-95"
              title="Toggle Camera View"
            >
              <Globe className="w-4 h-4 text-purple-600" />
              <span className="hidden sm:inline">
                {viewMode === "orbit" ? "Orbit View" : "Street View"}
              </span>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={onToggleAudio}
              className="w-10 h-10 rounded-2xl pastel-card flex items-center justify-center text-slate-600 hover:text-purple-600 transition-all shadow-md border border-white/90 active:scale-95"
              title={isAudioPlaying ? "Mute Atmosphere Audio" : "Play Atmosphere Audio"}
            >
              {isAudioPlaying ? <Volume2 className="w-4 h-4 text-purple-600" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Strict GitHub Direct Button */}
            <a
              href={PORTFOLIO_DATA.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white flex items-center gap-2 font-display text-xs font-semibold shadow-md transition-all active:scale-95"
              title="Visit Sonal Parmar's GitHub"
            >
              <Github className="w-4 h-4" />
              <span className="hidden sm:inline">GitHub</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-10 h-10 rounded-2xl pastel-card flex items-center justify-center text-slate-700 shadow-md border border-white/90"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto md:hidden mt-2 max-w-sm mx-auto pastel-card p-3 rounded-2xl shadow-xl border border-white/90 space-y-1">
            <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider px-2 py-1 block">
              City Buildings:
            </span>
            {PORTFOLIO_DATA.cityBuildings.map((b) => (
              <button
                key={b.id}
                onClick={() => {
                  onSelectBuilding(b.id);
                  onViewModeChange("building");
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-xl text-xs font-display font-medium text-slate-700 hover:bg-purple-50 hover:text-purple-700 flex items-center gap-2"
              >
                <span>{buildingIcons[b.id]}</span>
                <span>{b.name}</span>
              </button>
            ))}
          </div>
        )}
      </header>
    </>
  );
};
