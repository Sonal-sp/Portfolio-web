"use client";

import React from "react";
import { Sparkles, Compass, Radio } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-slate-800 bg-slate-950 py-12 px-4 text-slate-400">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono">
        {/* Telemetry Badges */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
            <Compass className="w-3.5 h-3.5 text-purple-400" />
            <span>VERSION: {PORTFOLIO_DATA.personal.version}</span>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
            <span>PROJECTS BUILT: {PORTFOLIO_DATA.personal.stats.projectsBuilt}</span>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
            <span>MH CET RANK: 1566 / 70K+</span>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
            <span>DJS POLYGON EDITORIAL CO-COMM</span>
          </div>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/60 border border-purple-800/60 text-purple-300 font-bold">
            <Radio className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span>CURRENT STATUS: {PORTFOLIO_DATA.personal.stats.status}</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-slate-900 text-center font-sans text-xs text-slate-500 flex items-center justify-center gap-1.5">
        <span>Designed with intention for curious minds worldwide • Sonal Parmar | A World Built by Curiosity</span>
      </div>
    </footer>
  );
};
