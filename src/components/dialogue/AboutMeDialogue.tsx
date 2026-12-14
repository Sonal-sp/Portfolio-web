"use client";

import React from "react";
import { GraduationCap, Award, Briefcase, Trophy, Compass, ArrowRight } from "lucide-react";
import { PORTFOLIO_DATA, LocationId } from "@/data/portfolioData";

interface AboutMeDialogueProps {
  onJumpToLocation: (id: LocationId) => void;
}

export const AboutMeDialogue: React.FC<AboutMeDialogueProps> = ({ onJumpToLocation }) => {
  return (
    <div className="space-y-4">
      {/* Intro */}
      <div className="p-4 rounded-2xl bg-[#FFF8EC] border border-[#FDE6C8] space-y-1.5">
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700">
          Curiosity Cottage • Personal Story
        </span>
        <h3 className="font-display font-bold text-base text-slate-900">
          Hi, I&apos;m Sonal Parmar
        </h3>
        <p className="font-sans text-xs text-slate-700 leading-relaxed">
          I&apos;m a second-year Computer Science and Engineering (Data Science) student at{" "}
          <strong>Dwarkadas J. Sanghvi College of Engineering (DJSCE), Mumbai</strong>. I love turning questions into working systems—whether that&apos;s an async Rust key-value store, an elderly fall-detection wearable, or a 3D digital globe.
        </p>
      </div>

      {/* Education */}
      <div className="space-y-2">
        <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <GraduationCap className="w-3.5 h-3.5 text-amber-600" />
          Education & Entrance Milestone
        </h4>

        <div className="space-y-2">
          <div className="p-3 rounded-xl bg-white border border-slate-200/80">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display font-bold text-xs text-slate-900">
                B.Tech CSE (Data Science) — D. J. Sanghvi (DJSCE)
              </span>
              <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 font-mono text-[10px] font-semibold">
                S.Y. B.Tech
              </span>
            </div>
            <p className="font-sans text-[11px] text-slate-600 mt-1">
              Secured <strong>All Maharashtra MH CET Rank 1566</strong> among <strong>70,000+ candidates</strong> statewide.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-white border border-slate-200/80">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display font-bold text-xs text-slate-900">
                Diploma in Computer Engineering — K. J. Somaiya Polytechnic
              </span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-mono text-[10px] font-semibold">
                94.00%
              </span>
            </div>
            <p className="font-sans text-[11px] text-slate-600 mt-1">
              Built strong foundations in C, C++, Java, Python, OS, Linux, Networking & DBMS (2023–2026). Secondary schooling: Lok Nagari Public School (89.60%, Sports Captain).
            </p>
          </div>
        </div>
      </div>

      {/* Experience & Leadership */}
      <div className="space-y-2">
        <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <Briefcase className="w-3.5 h-3.5 text-amber-600" />
          Roles & Experience
        </h4>

        <div className="grid grid-cols-1 gap-2">
          <div className="p-3 rounded-xl bg-white border border-slate-200/80 text-xs">
            <div className="flex items-center justify-between">
              <strong className="text-slate-900">Editorial Co-Comm Member</strong>
              <span className="font-mono text-[10px] text-amber-700">DJS Polygon • DJSCE</span>
            </div>
            <p className="font-sans text-[11px] text-slate-600 mt-0.5">
              Editing and curating student articles, engineering perspectives, and publication layouts.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-white border border-slate-200/80 text-xs">
            <div className="flex items-center justify-between">
              <strong className="text-slate-900">Creatives Co-Comm Member</strong>
              <span className="font-mono text-[10px] text-violet-700">Society for Data Science (S4DS)</span>
            </div>
            <p className="font-sans text-[11px] text-slate-600 mt-0.5">
              Designing technical media and data science event creatives at DJSCE.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-white border border-slate-200/80 text-xs">
            <div className="flex items-center justify-between">
              <strong className="text-slate-900">IT Support Intern</strong>
              <span className="font-mono text-[10px] text-blue-700">KJSSC / ITI Mumbai (Jun–Sep 2025)</span>
            </div>
            <p className="font-sans text-[11px] text-slate-600 mt-0.5">
              Supported institutional campus network infrastructure, academic systems, and hardware logistics.
            </p>
          </div>
        </div>
      </div>

      {/* Competitions Highlight */}
      <div className="space-y-2">
        <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <Trophy className="w-3.5 h-3.5 text-amber-600" />
          Competitions & Highlights
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {PORTFOLIO_DATA.competitions.map((comp) => (
            <span
              key={comp.id}
              className="px-2.5 py-1 rounded-xl bg-white border border-slate-200 font-sans text-[11px] text-slate-700"
            >
              <strong className="text-amber-700">{comp.badge}:</strong> {comp.title}
            </span>
          ))}
        </div>
      </div>

      {/* Quick Jump Actions */}
      <div className="pt-2 flex flex-wrap gap-2 justify-end">
        <button
          onClick={() => onJumpToLocation("project-city")}
          className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-display text-xs font-semibold inline-flex items-center gap-1.5 transition-transform active:scale-95"
        >
          <Compass className="w-3.5 h-3.5" />
          Visit Project City <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
