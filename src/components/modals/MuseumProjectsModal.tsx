"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA, ProjectMission } from "@/data/portfolioData";
import { ExternalLink, Github, Filter, Sparkles, Cpu, Layers, ShieldCheck, Terminal, Compass } from "lucide-react";

export const MuseumProjectsModal: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>("mini-redis");

  const categories = [
    "All",
    "Systems & Rust",
    "AI & Data Science",
    "Web & Full-Stack",
    "IoT & Mobile",
  ];

  const filterProject = (m: any) => {
    if (selectedCategory === "All") return true;
    if (selectedCategory === "Systems & Rust") return m.id === "mini-redis" || m.techStack.includes("Rust");
    if (selectedCategory === "AI & Data Science") return m.category === "AI & ML" || m.techStack.includes("Python") || m.id === "cine-ai" || m.id === "nova-voice-assistant";
    if (selectedCategory === "Web & Full-Stack") return m.category === "Full-Stack Web" || m.id === "my-cute-photobooth" || m.id === "geo-insights" || m.id === "swift-shift";
    if (selectedCategory === "IoT & Mobile") return m.id === "safestep-capstone" || m.techStack.includes("Flutter") || m.techStack.includes("ESP32 C3") || m.id === "pokemon-ar-sim";
    return true;
  };

  const filteredMissions = PORTFOLIO_DATA.missions.filter(filterProject);

  return (
    <div className="space-y-6 text-slate-800">
      {/* Museum Header Banner */}
      <div className="p-5 rounded-3xl bg-purple-50 border border-purple-200/70 shadow-sm flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-md text-xl">
          🏛️
        </div>
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 font-mono text-[11px] font-semibold mb-1">
            <Sparkles className="w-3 h-3 text-purple-600" />
            Signature City Landmark • 9 Verified Projects
          </div>
          <h3 className="font-display font-bold text-lg text-slate-900">
            The Museum of Curiosity
          </h3>
          <p className="font-sans text-xs text-slate-600 mt-1 leading-relaxed">
            Every exhibit in this pavilion is an authentic project engineered from scratch—from an async Tokio in-memory database in Rust to an ESP32 wearable fall detector with automated WhatsApp SOS alerts.
          </p>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs text-slate-500 flex items-center gap-1 mr-1">
          <Filter className="w-3.5 h-3.5" /> Filter:
        </span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-display font-medium transition-all ${
              selectedCategory === cat
                ? "bg-purple-600 text-white shadow-sm shadow-purple-500/25"
                : "bg-white text-slate-600 border border-slate-200 hover:border-purple-300 hover:text-purple-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Exhibition Cards Grid */}
      <div className="space-y-4">
        {filteredMissions.map((project) => {
          const isExpanded = expandedProjectId === project.id;

          return (
            <div
              key={project.id}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                isExpanded
                  ? "bg-white border-purple-300 shadow-md ring-1 ring-purple-100"
                  : "bg-white/80 border-slate-200/80 hover:border-purple-200 hover:bg-white shadow-sm"
              }`}
            >
              {/* Project Card Header (Collapsible toggle) */}
              <div
                onClick={() => setExpandedProjectId(isExpanded ? null : project.id)}
                className="p-4 sm:p-5 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200 text-purple-700 flex items-center justify-center font-mono font-bold text-sm shrink-0">
                    {project.id === "mini-redis" && "🦀"}
                    {project.id === "nova-voice-assistant" && "🎙️"}
                    {project.id === "my-cute-photobooth" && "📸"}
                    {project.id === "cine-ai" && "🎬"}
                    {project.id === "geo-insights" && "🌍"}
                    {project.id === "safestep-capstone" && "⚡"}
                    {project.id === "cyberguard-pro" && "🛡️"}
                    {project.id === "pokemon-ar-sim" && "✨"}
                    {project.id === "swift-shift" && "📦"}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                        {project.year}
                      </span>
                      <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-50 text-purple-700">
                        {project.category}
                      </span>
                      <span className="font-mono text-[10px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        {project.status}
                      </span>
                    </div>
                    <h4 className="font-display font-bold text-base text-slate-900 group-hover:text-purple-600">
                      {project.title}
                    </h4>
                    <p className="font-sans text-xs text-slate-500 line-clamp-1 mt-0.5">
                      {project.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  <span className="font-mono text-[11px] text-purple-600 hover:underline">
                    {isExpanded ? "Collapse details ▲" : "View exhibit ▼"}
                  </span>
                </div>
              </div>

              {/* Expanded Exhibit Details */}
              {isExpanded && (
                <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-slate-100 space-y-4">
                  {/* Summary & Problem Space */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                      <span className="font-mono font-bold text-purple-700 uppercase tracking-wide text-[10px] block mb-1">
                        WHAT IT IS
                      </span>
                      <p className="text-slate-700 leading-relaxed">{project.summary}</p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                      <span className="font-mono font-bold text-amber-700 uppercase tracking-wide text-[10px] block mb-1">
                        PROBLEM IT SOLVES
                      </span>
                      <p className="text-slate-700 leading-relaxed">{project.problem}</p>
                    </div>
                  </div>

                  {/* Architecture & Flowchart */}
                  <div className="p-3.5 rounded-xl bg-purple-50/50 border border-purple-100 space-y-2">
                    <span className="font-mono font-bold text-purple-800 uppercase tracking-wide text-[10px] flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-purple-600" />
                      Architecture & Data Flow
                    </span>
                    <p className="text-xs text-slate-700 font-medium">{project.architecture.overview}</p>
                    <div className="space-y-1 pt-1 font-mono text-[11px] text-slate-600">
                      {project.architecture.flowchart.map((step, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <span className="text-purple-500 font-bold">↳</span>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Key Features */}
                  <div className="space-y-1.5">
                    <span className="font-mono font-bold text-slate-700 uppercase tracking-wide text-[10px]">
                      Core Features
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {project.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="pt-1 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 font-mono text-[10px] font-semibold text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links Row: Live Demo + Strict GitHub */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-700 font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      Verified Implementation
                    </div>

                    <div className="flex items-center gap-2">
                      {project.liveUrl && project.liveUrl !== project.githubUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-display text-xs font-medium flex items-center gap-1.5 shadow-sm transition-all"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Live Demo
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-display text-xs font-medium flex items-center gap-1.5 shadow-sm shadow-purple-500/20 transition-all"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Inspect Code on GitHub
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
