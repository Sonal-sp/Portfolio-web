"use client";

import React from "react";
import { Cpu, Brain, Sparkles, Award, ExternalLink, Feather, BookOpen } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

interface AiResearchLabDialogueProps {
  onJumpToLocation: (id: "project-city") => void;
}

export const AiResearchLabDialogue: React.FC<AiResearchLabDialogueProps> = ({
  onJumpToLocation,
}) => {
  const aiProjects = PORTFOLIO_DATA.missions.filter(
    (m) =>
      m.category === "AI & ML" ||
      m.id === "pokemon-ar-sim" ||
      m.id === "safestep-capstone" ||
      m.id === "cyberguard-pro"
  );

  const aiCerts = PORTFOLIO_DATA.certifications.slice(0, 5);

  return (
    <div className="space-y-4">
      {/* Lab Intro */}
      <div className="p-3.5 rounded-2xl bg-[#E8FAF0] border border-[#A7F3D0] text-xs text-slate-700 leading-relaxed">
        Inside the <strong className="text-emerald-800">AI Research Lab</strong> — pursuing{" "}
        <strong>B.Tech in CSE (Data Science)</strong> at <strong>DJSCE, Mumbai</strong>, applying NLP sentiment pipelines, speech AI, sensor fusion, and computer vision.
      </div>

      {/* Campus Technical & Editorial Involvement */}
      <div className="space-y-2">
        <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <Feather className="w-3.5 h-3.5 text-emerald-600" />
          Data Science & Technical Communities
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="p-3 rounded-xl bg-white border border-emerald-200/80">
            <span className="font-mono text-[10px] font-bold text-emerald-700 uppercase block">
              Society for Data Science (S4DS)
            </span>
            <h5 className="font-display font-bold text-xs text-slate-900 mt-0.5">
              Creatives Co-Comm Member
            </h5>
            <p className="font-sans text-[11px] text-slate-600 mt-1">
              Designing technical visuals, workshop outreach assets, and data science storytelling for DJSCE&apos;s S4DS chapter.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-white border border-amber-200/80">
            <span className="font-mono text-[10px] font-bold text-amber-700 uppercase block">
              DJS Polygon • DJSCE
            </span>
            <h5 className="font-display font-bold text-xs text-slate-900 mt-0.5">
              Editorial Co-Comm Member
            </h5>
            <p className="font-sans text-[11px] text-slate-600 mt-1">
              Curating engineering articles, research essays, and editorial publication design for the official student publication.
            </p>
          </div>
        </div>
      </div>

      {/* AI / ML & Data Applied Projects */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <Brain className="w-3.5 h-3.5 text-emerald-600" />
            AI, NLP & Vision Systems
          </h4>
          <button
            onClick={() => onJumpToLocation("project-city")}
            className="font-mono text-[10px] font-semibold text-emerald-700 hover:underline inline-flex items-center gap-1"
          >
            Inspect full specs <ExternalLink className="w-3 h-3" />
          </button>
        </div>

        <div className="space-y-2">
          {aiProjects.map((proj) => (
            <div
              key={proj.id}
              className="p-3 rounded-xl bg-white border border-slate-200/80 flex items-start justify-between gap-3"
            >
              <div>
                <h5 className="font-display font-bold text-xs text-slate-900">
                  {proj.title}
                </h5>
                <p className="font-sans text-[11px] text-slate-600 mt-0.5">
                  {proj.tagline}
                </p>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-mono text-[10px] font-semibold shrink-0">
                {proj.techStack[0]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications & Research Questions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 space-y-2">
          <h5 className="font-display font-bold text-xs text-slate-900 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-emerald-600" />
            Verified Certifications
          </h5>
          <ul className="space-y-1.5">
            {aiCerts.map((cert) => (
              <li key={cert.title} className="font-sans text-[11px] text-slate-600 leading-tight">
                <strong className="text-slate-800">{cert.title}</strong>{" "}
                <span className="font-mono text-[10px] text-slate-400">• {cert.issuer}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 space-y-2">
          <h5 className="font-display font-bold text-xs text-slate-900 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            Active Research Notes
          </h5>
          <ul className="space-y-1.5">
            {PORTFOLIO_DATA.thoughtArchive.map((note) => (
              <li key={note.id} className="font-sans text-[11px] text-slate-600 leading-tight">
                <strong className="text-slate-800">{note.title}</strong>
                <span className="block text-[10px] text-slate-500 mt-0.5">
                  {note.insights[0]}
                </span>
              </li>
            ))}
          </ul>
          <div className="pt-1 border-t border-slate-100 flex items-center gap-1.5 font-mono text-[10px] text-slate-500">
            <BookOpen className="w-3 h-3 text-emerald-600 shrink-0" />
            <span>Reading: Operating System Concepts</span>
          </div>
        </div>
      </div>
    </div>
  );
};
