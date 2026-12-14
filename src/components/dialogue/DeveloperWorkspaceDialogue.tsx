"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Layers, Database, Wrench, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const GROUP_ICONS: Record<string, React.ReactNode> = {
  languages: <Code2 className="w-3.5 h-3.5" />,
  frameworks: <Layers className="w-3.5 h-3.5" />,
  databases: <Database className="w-3.5 h-3.5" />,
  tools: <Wrench className="w-3.5 h-3.5" />,
  technologies: <Sparkles className="w-3.5 h-3.5" />,
};

export const DeveloperWorkspaceDialogue: React.FC = () => {
  const [activeGroupId, setActiveGroupId] = useState<string>("languages");

  const activeGroup =
    PORTFOLIO_DATA.workspaceSkills.find((g) => g.id === activeGroupId) ||
    PORTFOLIO_DATA.workspaceSkills[0];

  return (
    <div className="space-y-4">
      <div className="p-3.5 rounded-2xl bg-[#E8F4FD] border border-[#BFDBFE] text-xs text-slate-700 leading-relaxed">
        Inside <strong className="text-blue-800">Developer Workspace</strong> — practical skills organized by what I actually ship with across Rust, Python, TypeScript, Flutter, Supabase, and embedded C++.
      </div>

      {/* Category Selector */}
      <div className="flex flex-wrap gap-1.5">
        {PORTFOLIO_DATA.workspaceSkills.map((group) => {
          const active = activeGroup.id === group.id;
          return (
            <button
              key={group.id}
              onClick={() => setActiveGroupId(group.id)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-display font-semibold inline-flex items-center gap-1.5 transition-all active:scale-95 ${
                active
                  ? "bg-blue-600 text-white shadow-sm shadow-blue-500/25"
                  : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-700"
              }`}
            >
              {GROUP_ICONS[group.id]}
              <span>{group.title.split(" & ")[0]}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Category Skills */}
      <motion.div
        key={activeGroup.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="space-y-2.5"
      >
        <div className="flex items-center justify-between">
          <h4 className="font-display font-bold text-sm text-slate-900">
            {activeGroup.title}
          </h4>
          <span className="font-mono text-[10px] text-slate-500">
            {activeGroup.items.length} verified skills
          </span>
        </div>
        <p className="font-sans text-[11px] text-slate-600">
          {activeGroup.description}
        </p>

        <div className="grid grid-cols-1 gap-2 pt-1">
          {activeGroup.items.map((item) => (
            <div
              key={item.name}
              className="p-3 rounded-xl bg-white border border-slate-200/80 hover:border-blue-300 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
            >
              <span className="font-display font-bold text-xs text-slate-900">
                {item.name}
              </span>
              <span className="font-mono text-[10px] text-slate-500 sm:text-right">
                {item.context}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
