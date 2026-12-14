"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowLeft } from "lucide-react";
import { PORTFOLIO_DATA, LocationId } from "@/data/portfolioData";
import { ProjectCityDialogue } from "./ProjectCityDialogue";
import { DeveloperWorkspaceDialogue } from "./DeveloperWorkspaceDialogue";
import { AiResearchLabDialogue } from "./AiResearchLabDialogue";
import { AboutMeDialogue } from "./AboutMeDialogue";
import { ContactStationDialogue } from "./ContactStationDialogue";

interface DialogueContainerProps {
  activeLocationId: LocationId | null;
  onClose: () => void;
  onSelectLocation: (id: LocationId) => void;
}

export const DialogueContainer: React.FC<DialogueContainerProps> = ({
  activeLocationId,
  onClose,
  onSelectLocation,
}) => {
  const activeLocation = PORTFOLIO_DATA.globeLocations.find(
    (loc) => loc.id === activeLocationId
  );

  useEffect(() => {
    if (!activeLocationId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeLocationId, onClose]);

  return (
    <AnimatePresence>
      {activeLocation && (
        <>
          {/* Subtle click-away layer on mobile */}
          <motion.div
            key="dialogue-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-30 bg-slate-900/15 md:bg-transparent pointer-events-auto md:pointer-events-none"
          />

          {/* Floating Responsive Dialogue Panel (keeps globe visible alongside!) */}
          <motion.aside
            key={activeLocation.id}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeLocation.name}
            className="fixed z-40 bottom-3 inset-x-3 md:inset-x-auto md:right-5 md:top-16 md:bottom-5 md:w-[460px] lg:w-[500px] max-h-[82vh] md:max-h-none bg-[#FFFDF8]/95 backdrop-blur-xl rounded-3xl border border-white shadow-[0_24px_60px_-15px_rgba(30,41,59,0.22)] flex flex-col overflow-hidden pointer-events-auto"
          >
            {/* Dialogue Header */}
            <div className="px-5 py-3.5 border-b border-slate-200/70 flex items-center justify-between bg-white/80 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="w-3 h-3 rounded-full shrink-0 shadow-sm"
                  style={{ backgroundColor: activeLocation.accentColor }}
                />
                <div className="min-w-0">
                  <h2 className="font-display font-bold text-sm sm:text-base text-slate-900 truncate">
                    {activeLocation.name}
                  </h2>
                  <p className="font-mono text-[10px] text-slate-500 uppercase tracking-wider truncate">
                    {activeLocation.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-display text-[11px] font-semibold inline-flex items-center gap-1 transition-all active:scale-95"
                  title="Back to Globe"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>Globe</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-slate-900 hover:border-slate-300 flex items-center justify-center transition-all active:scale-95"
                  aria-label="Close dialogue"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Internal Scrollable Body */}
            <div className="p-4 sm:p-5 overflow-y-auto flex-1">
              {activeLocation.id === "project-city" && <ProjectCityDialogue />}
              {activeLocation.id === "developer-workspace" && <DeveloperWorkspaceDialogue />}
              {activeLocation.id === "ai-research-lab" && (
                <AiResearchLabDialogue onJumpToLocation={onSelectLocation} />
              )}
              {activeLocation.id === "about-me" && (
                <AboutMeDialogue onJumpToLocation={onSelectLocation} />
              )}
              {activeLocation.id === "contact-station" && <ContactStationDialogue />}
            </div>

            {/* Subtle Location Switcher Footer */}
            <div className="px-4 py-2.5 border-t border-slate-200/70 bg-white/80 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
              {PORTFOLIO_DATA.globeLocations.map((loc) => {
                const active = loc.id === activeLocation.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => onSelectLocation(loc.id)}
                    className={`px-2.5 py-1 rounded-xl font-mono text-[10px] font-semibold whitespace-nowrap transition-all shrink-0 ${
                      active
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {loc.name}
                  </button>
                );
              })}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
