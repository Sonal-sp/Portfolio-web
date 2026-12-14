"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, ChevronDown, ChevronUp, Cpu, ShieldCheck } from "lucide-react";
import { PORTFOLIO_DATA, ProjectMission } from "@/data/portfolioData";
import { ProjectIllustration } from "./ProjectIllustration";

const FILTER_TABS = [
  "All",
  "Systems & Rust",
  "AI & Data",
  "Full-Stack Web",
  "IoT & AR",
] as const;

export const ProjectCityDialogue: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [expandedId, setExpandedId] = useState<string | null>("mini-redis");

  const filteredProjects = PORTFOLIO_DATA.missions.filter((m: ProjectMission) => {
    if (selectedFilter === "All") return true;
    if (selectedFilter === "Systems & Rust")
      return m.id === "mini-redis" || m.id === "cyberguard-pro";
    if (selectedFilter === "AI & Data")
      return m.category === "AI & ML" || m.id === "cine-ai" || m.id === "nova-voice-assistant";
    if (selectedFilter === "Full-Stack Web")
      return m.category === "Full-Stack Web";
    if (selectedFilter === "IoT & AR")
      return m.id === "safestep-capstone" || m.id === "pokemon-ar-sim";
    return true;
  });

  return (
    <div className="space-y-4">
      {/* Intro Note */}
      <div className="p-3.5 rounded-2xl bg-[#F3EFFF] border border-[#DFD6FB] text-xs text-slate-700 leading-relaxed">
        Welcome to <strong className="text-violet-800">Project City</strong> — explore{" "}
        <strong>{PORTFOLIO_DATA.missions.length} authentic systems</strong> across Rust concurrency, Python AI/NLP, embedded ESP32 IoT, computer vision, and interactive WebGL.
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-1.5">
        {FILTER_TABS.map((tab) => {
          const active = selectedFilter === tab;
          return (
            <button
              key={tab}
              onClick={() => setSelectedFilter(tab)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-display font-semibold transition-all active:scale-95 ${
                active
                  ? "bg-violet-600 text-white shadow-sm shadow-violet-500/25"
                  : "bg-slate-100/90 text-slate-600 hover:bg-violet-50 hover:text-violet-700"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Project Cards */}
      <div className="space-y-3">
        {filteredProjects.map((project, index) => {
          const isExpanded = expandedId === project.id;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: index * 0.03 }}
              className={`rounded-2xl border transition-all overflow-hidden ${
                isExpanded
                  ? "bg-white border-violet-300 shadow-md"
                  : "bg-white/90 border-slate-200/80 hover:border-violet-200 hover:shadow-sm"
              }`}
            >
              <button
                type="button"
                onClick={() => setExpandedId(isExpanded ? null : project.id)}
                className="w-full text-left p-3.5 flex items-start gap-3.5 transition-colors hover:bg-slate-50/60"
              >
                <ProjectIllustration projectId={project.id} />

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span className="px-2 py-0.5 rounded-md bg-violet-50 text-violet-700 font-mono text-[10px] font-semibold">
                      {project.category}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-mono text-[10px]">
                      {project.year}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-sm text-slate-900 leading-snug">
                    {project.title}
                  </h4>
                  <p className="font-sans text-[11px] text-slate-600 line-clamp-2 mt-0.5">
                    {project.tagline}
                  </p>
                </div>

                <span className="text-slate-400 pt-1 shrink-0">
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </span>
              </button>

              {isExpanded && (
                <div className="px-4 pb-4 pt-2 border-t border-slate-100 space-y-3 bg-slate-50/40">
                  <p className="font-sans text-xs text-slate-700 leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="p-3 rounded-xl bg-white border border-slate-200/70 space-y-1.5">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-violet-700 uppercase tracking-wide">
                      <Cpu className="w-3.5 h-3.5" />
                      Problem & Architecture
                    </div>
                    <p className="font-sans text-[11px] text-slate-600 leading-relaxed">
                      <strong>Solves:</strong> {project.problem}
                    </p>
                    <p className="font-sans text-[11px] text-slate-600 leading-relaxed">
                      <strong>Stack Flow:</strong> {project.architecture.overview}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-white border border-slate-200 font-mono text-[10px] font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-200/60 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-700 font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {project.status}
                    </span>

                    <div className="flex items-center gap-2">
                      {project.liveUrl && project.liveUrl !== project.githubUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-display text-[11px] font-semibold inline-flex items-center gap-1.5 transition-transform active:scale-95"
                        >
                          <ExternalLink className="w-3 h-3" />
                          Live Demo
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-display text-[11px] font-semibold inline-flex items-center gap-1.5 transition-transform active:scale-95"
                      >
                        <Github className="w-3 h-3" />
                        GitHub Repo
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </motion.article>
          );
        })}
      </div>
    </div>
  );
};
