"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { BookOpen, Sparkles, Award, FileText, CheckCircle2, Feather, Users, Terminal } from "lucide-react";

export const EditorialStudioModal: React.FC = () => {
  return (
    <div className="space-y-6 text-slate-800">
      {/* Studio Header Banner */}
      <div className="p-5 rounded-3xl bg-amber-50/80 border border-amber-200/70 shadow-sm flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-md text-xl">
          ✍️
        </div>
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-mono text-[11px] font-semibold mb-1">
            <Sparkles className="w-3 h-3 text-amber-600" />
            The Editorial Studio • Publications & Leadership
          </div>
          <h3 className="font-display font-bold text-lg text-slate-900">
            DJS Polygon, S4DS & Real-World Operations
          </h3>
          <p className="font-sans text-xs text-slate-600 mt-1 leading-relaxed">
            Engineering is not isolated to code; it requires articulate communication, publication design, community leadership, and dependable infrastructure operations.
          </p>
        </div>
      </div>

      {/* Primary Extracurricular Roles Grid */}
      <div className="space-y-4">
        <h4 className="font-display font-bold text-sm text-slate-900 flex items-center gap-2">
          <Feather className="w-4 h-4 text-amber-600" />
          Active Extracurricular & Editorial Roles
        </h4>

        {/* Role 1: Editorial Co-Comm at DJS Polygon */}
        <div className="p-4 rounded-2xl bg-white border border-amber-200/80 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-amber-500" />
              <h5 className="font-display font-bold text-sm text-slate-900">
                Editorial Co-Comm Member
              </h5>
            </div>
            <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800">
              DJS Polygon • DJSCE
            </span>
          </div>
          <p className="font-sans text-xs text-slate-600 leading-relaxed mb-3">
            Serving as Editorial Co-Committee member at <strong>DJS Polygon</strong>, the official student publication and editorial body of Dwarkadas J. Sanghvi College of Engineering. Responsible for curating technical essays, articles on emerging engineering paradigms, interview features, and publication layouts.
          </p>
          <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">Technical Writing</span>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">Editorial Review</span>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">Publication Design</span>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">Campus Journalism</span>
          </div>
        </div>

        {/* Role 2: Creatives Co-Comm at S4DS */}
        <div className="p-4 rounded-2xl bg-white border border-purple-200/80 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-purple-500" />
              <h5 className="font-display font-bold text-sm text-slate-900">
                Creatives Co-Comm Member
              </h5>
            </div>
            <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-100 text-purple-800">
              Society for Data Science (S4DS) • DJSCE
            </span>
          </div>
          <p className="font-sans text-xs text-slate-600 leading-relaxed mb-3">
            Designing promotional media assets, technical explainers, and interactive event branding for the <strong>Society for Data Science (S4DS)</strong> chapter at D. J. Sanghvi. Translating complex data science, machine learning, and AI concepts into approachable visual materials.
          </p>
          <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">Visual Communication</span>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">Data Science Outreach</span>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">Figma & UI Asset Design</span>
          </div>
        </div>

        {/* Role 3: IT Support Internship at KJSSC */}
        <div className="p-4 rounded-2xl bg-white border border-blue-200/80 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-500" />
              <h5 className="font-display font-bold text-sm text-slate-900">
                IT Support Intern
              </h5>
            </div>
            <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-100 text-blue-800">
              K. J. Somaiya Private Training Institute (ITI) / KJSSC
            </span>
          </div>
          <p className="font-sans text-xs text-slate-600 leading-relaxed mb-3">
            Managed real-world institutional IT infrastructure operations, campus computer lab systems, network troubleshooting, and enterprise software deployments under high daily academic demand.
          </p>
          <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">Network Hardware</span>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">Linux & Windows Systems</span>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">Infrastructure Operations</span>
          </div>
        </div>
      </div>

      {/* Competitions & Contests List */}
      <div className="space-y-3 pt-2">
        <h4 className="font-display font-bold text-sm text-slate-900 flex items-center gap-2">
          <Award className="w-4 h-4 text-purple-600" />
          Competitions, Contests & Recognitions
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PORTFOLIO_DATA.competitions.map((comp) => (
            <div
              key={comp.id}
              className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 hover:bg-white hover:shadow-sm transition-all text-xs"
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="font-mono text-[10px] font-bold text-purple-700 px-2 py-0.5 rounded bg-purple-50">
                  {comp.badge}
                </span>
                <span className="font-mono text-[10px] text-slate-500">{comp.date}</span>
              </div>
              <h5 className="font-display font-bold text-slate-900 text-xs mb-1">
                {comp.title}
              </h5>
              <p className="font-sans text-[11px] font-semibold text-emerald-700 mb-1">
                {comp.achievement}
              </p>
              <p className="font-sans text-[11px] text-slate-500 leading-snug">
                {comp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
