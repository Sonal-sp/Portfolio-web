"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Sparkles, Award, GraduationCap, Compass, BookOpen, Heart, ArrowRight } from "lucide-react";

interface Props {
  onExploreProjects: () => void;
}

export const CuriosityHouseModal: React.FC<Props> = ({ onExploreProjects }) => {
  return (
    <div className="space-y-8 text-slate-800">
      {/* Dialogue Opening Header */}
      <div className="p-5 rounded-3xl bg-amber-50/80 border border-amber-200/60 shadow-sm flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-600 shrink-0 text-xl font-bold">
          🏡
        </div>
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-mono text-[11px] font-semibold mb-1">
            <Sparkles className="w-3 h-3 text-amber-600" />
            Dialogue at Curiosity House
          </div>
          <p className="font-display font-medium text-slate-800 text-sm leading-relaxed">
            <span className="font-bold text-amber-800">Curious Visitor:</span> &quot;Who lives here?&quot; <br />
            <span className="font-bold text-purple-700">Guide:</span> &quot;Sonal Parmar—a student engineer from DJSCE who believes every great innovation begins with asking why.&quot;
          </p>
        </div>
      </div>

      {/* Main Bio & Headline */}
      <div>
        <h3 className="font-display font-bold text-2xl text-slate-900 mb-2">
          Hi, I&apos;m Sonal Parmar 👋
        </h3>
        <p className="font-sans text-base text-slate-600 leading-relaxed">
          I am currently pursuing <span className="font-semibold text-purple-700">B.Tech in Computer Science and Engineering (Data Science)</span> at{" "}
          <span className="font-semibold text-slate-900">Dwarkadas J. Sanghvi College of Engineering (DJSCE), Mumbai</span>.
          I build high-performance systems, data science pipelines, AI assistants, and spatial web experiences driven by continuous curiosity.
        </p>
      </div>

      {/* Academic Highlights Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="font-mono text-[11px] font-semibold text-purple-600 uppercase tracking-wide">
                State Entrance Rank
              </span>
              <h4 className="font-display font-bold text-sm text-slate-900">
                MH CET State Rank 1566
              </h4>
            </div>
          </div>
          <p className="font-sans text-xs text-slate-600">
            Ranked 1566 among 70,000+ candidates across Maharashtra State, earning admission to D. J. Sanghvi College of Engineering for CSE (Data Science).
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="font-mono text-[11px] font-semibold text-emerald-600 uppercase tracking-wide">
                Diploma in Computer Engineering
              </span>
              <h4 className="font-display font-bold text-sm text-slate-900">
                94.00% Aggregate Score
              </h4>
            </div>
          </div>
          <p className="font-sans text-xs text-slate-600">
            Graduated from K. J. Somaiya Polytechnic with 94.00%, mastering core systems, data structures, networking, OS theory, and low-level programming.
          </p>
        </div>
      </div>

      {/* The Curiosity Manifesto */}
      <div className="p-5 rounded-3xl bg-purple-50/60 border border-purple-200/60 space-y-3">
        <div className="flex items-center gap-2 text-purple-800 font-display font-bold text-sm">
          <Compass className="w-4 h-4 text-purple-600" />
          The Core Mindset: Why Curiosity?
        </div>
        <p className="font-sans text-xs text-slate-700 leading-relaxed italic">
          &quot;Technology is not just about writing code—it is about reducing uncertainty for people. Whether building an async key-value database in Rust, an elderly fall-detection wearable with ESP32, or a real-time NLP sentiment engine, I build to understand how things work at their deepest level.&quot;
        </p>
      </div>

      {/* Key Origin Milestones */}
      <div className="space-y-3">
        <h4 className="font-display font-bold text-sm text-slate-900 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-amber-500" />
          Key Milestones
        </h4>
        <div className="space-y-2 font-sans text-xs text-slate-600">
          <div className="p-3 rounded-xl bg-white/70 border border-slate-100 flex items-start gap-3">
            <span className="font-mono font-bold text-purple-600 shrink-0">2026</span>
            <span>
              Admitted to <strong>DJSCE CSE (Data Science)</strong> (Rank 1566/70,000+). Appointed <strong>Editorial Co-Comm at DJS Polygon</strong> and <strong>Creatives Co-Comm at S4DS</strong>.
            </span>
          </div>
          <div className="p-3 rounded-xl bg-white/70 border border-slate-100 flex items-start gap-3">
            <span className="font-mono font-bold text-purple-600 shrink-0">2025-26</span>
            <span>
              Final Year Capstone: Architected <strong>SafeStep</strong> (smart elderly fall detection band with ESP32 C3, Flutter app, and automated n8n WhatsApp SOS).
            </span>
          </div>
          <div className="p-3 rounded-xl bg-white/70 border border-slate-100 flex items-start gap-3">
            <span className="font-mono font-bold text-purple-600 shrink-0">2023-26</span>
            <span>
              Mastered core Computer Engineering at K. J. Somaiya Polytechnic (94.00%). Completed IT Infrastructure Support internship at KJSSC.
            </span>
          </div>
        </div>
      </div>

      {/* Next Step CTA */}
      <div className="pt-2 flex justify-end">
        <button
          onClick={onExploreProjects}
          className="px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-display font-medium text-xs shadow-md shadow-purple-500/20 flex items-center gap-2 transition-all active:scale-95"
        >
          Explore the Museum of Curiosity <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
