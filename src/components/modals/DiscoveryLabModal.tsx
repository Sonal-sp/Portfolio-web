"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Cpu, Sparkles, Terminal, Code2, Server, Smartphone, Wrench, ChevronRight } from "lucide-react";

export const DiscoveryLabModal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("languages");

  const categoryIcons: Record<string, React.ReactNode> = {
    languages: <Code2 className="w-4 h-4" />,
    "ai-data-science": <Sparkles className="w-4 h-4" />,
    backend: <Server className="w-4 h-4" />,
    "mobile-hardware": <Smartphone className="w-4 h-4" />,
    tools: <Wrench className="w-4 h-4" />,
  };

  const activeCategory = PORTFOLIO_DATA.constellationCategories.find((c) => c.id === activeTab) || PORTFOLIO_DATA.constellationCategories[0];

  return (
    <div className="space-y-6 text-slate-800">
      {/* Lab Header */}
      <div className="p-5 rounded-3xl bg-blue-50/80 border border-blue-200/70 shadow-sm flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md text-xl">
          🔬
        </div>
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 font-mono text-[11px] font-semibold mb-1">
            <Cpu className="w-3 h-3 text-blue-600" />
            The Discovery Lab • Technical Stack & Instruments
          </div>
          <h3 className="font-display font-bold text-lg text-slate-900">
            Experimentation, Systems & Concurrency
          </h3>
          <p className="font-sans text-xs text-slate-600 mt-1 leading-relaxed">
            No empty buzzwords or generic progress bars. Each skill represents real code implemented in projects like mini_redis in Rust, Nova in Python, or SafeStep in Flutter & C++.
          </p>
        </div>
      </div>

      {/* Lab Category Navigation Tabs */}
      <div className="flex flex-wrap gap-2 pt-1 border-b border-slate-200 pb-3">
        {PORTFOLIO_DATA.constellationCategories.slice(0, 5).map((cat) => {
          const isActive = activeTab === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-display font-medium flex items-center gap-2 transition-all ${
                isActive
                  ? "bg-blue-600 text-white shadow-sm shadow-blue-500/20"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-700"
              }`}
            >
              {categoryIcons[cat.id] || <Code2 className="w-3.5 h-3.5" />}
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Skills Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-display font-bold text-sm text-slate-900">
            {activeCategory.name}
          </h4>
          <span className="font-mono text-[11px] text-slate-500">
            {activeCategory.skills.length} Instruments
          </span>
        </div>
        <p className="font-sans text-xs text-slate-500">
          {activeCategory.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {activeCategory.skills.map((skill, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-sm hover:border-blue-300 hover:shadow-md transition-all text-xs space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-slate-900 text-xs">
                  {skill.name}
                </span>
                {skill.whereUsed && (
                  <span className="font-mono text-[9px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                    Applied in code
                  </span>
                )}
              </div>

              {skill.whereUsed && (
                <p className="font-mono text-[10px] text-slate-500 leading-tight">
                  <span className="text-slate-400">Context:</span> {skill.whereUsed}
                </p>
              )}

              {skill.experienceNotes && (
                <p className="font-sans text-[11px] text-slate-600 leading-snug">
                  {skill.experienceNotes}
                </p>
              )}

              {skill.whatLearned && (
                <div className="pt-1 border-t border-slate-100 flex items-start gap-1.5 text-[10px] text-emerald-700 font-mono">
                  <span className="font-bold">Insight:</span>
                  <span>{skill.whatLearned}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
