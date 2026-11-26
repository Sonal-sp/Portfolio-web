"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA, CityBuilding } from "@/data/portfolioData";
import { CuriosityHouseModal } from "./CuriosityHouseModal";
import { MuseumProjectsModal } from "./MuseumProjectsModal";
import { EditorialStudioModal } from "./EditorialStudioModal";
import { DiscoveryLabModal } from "./DiscoveryLabModal";
import { PostOfficeModal } from "./PostOfficeModal";

interface Props {
  activeBuildingId: string | null;
  onClose: () => void;
  onSwitchBuilding: (buildingId: string) => void;
}

export const BuildingModalContainer: React.FC<Props> = ({
  activeBuildingId,
  onClose,
  onSwitchBuilding,
}) => {
  const building: CityBuilding | undefined = PORTFOLIO_DATA.cityBuildings.find(
    (b) => b.id === activeBuildingId
  );

  // Close on ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!building) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/35 backdrop-blur-md transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-3xl max-h-[90vh] bg-white/95 backdrop-blur-2xl rounded-3xl border border-white/90 shadow-2xl overflow-hidden flex flex-col z-10"
        >
          {/* Header Bar */}
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70 shrink-0">
            <div className="flex items-center gap-2.5">
              <span
                className="w-3.5 h-3.5 rounded-full shadow-sm"
                style={{ backgroundColor: building.accentColor }}
              />
              <div>
                <h2 className="font-display font-bold text-base text-slate-900 leading-tight">
                  {building.name}
                </h2>
                <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider block">
                  {building.categoryTitle}
                </span>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-2xl bg-white border border-slate-200 text-slate-500 hover:text-slate-900 hover:border-slate-300 flex items-center justify-center transition-all active:scale-95 shadow-sm"
              title="Close (ESC)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body Content (Scrollable) */}
          <div className="p-6 overflow-y-auto no-scrollbar flex-1">
            {building.id === "curiosity-house" && (
              <CuriosityHouseModal onExploreProjects={() => onSwitchBuilding("museum-of-curiosity")} />
            )}
            {building.id === "museum-of-curiosity" && <MuseumProjectsModal />}
            {building.id === "editorial-studio" && <EditorialStudioModal />}
            {building.id === "discovery-lab" && <DiscoveryLabModal />}
            {building.id === "post-office" && <PostOfficeModal />}
          </div>

          {/* Quick Building Teleport Strip (Footer) */}
          <div className="px-6 py-3 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between text-xs shrink-0">
            <span className="font-mono text-[11px] text-slate-500 hidden sm:inline">
              Jump to other city buildings:
            </span>
            <div className="flex items-center gap-1.5 overflow-x-auto py-0.5 w-full sm:w-auto">
              {PORTFOLIO_DATA.cityBuildings.map((b) => (
                <button
                  key={b.id}
                  onClick={() => onSwitchBuilding(b.id)}
                  className={`px-2.5 py-1 rounded-xl font-mono text-[10px] font-semibold transition-all shrink-0 ${
                    b.id === building.id
                      ? "bg-slate-900 text-white"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-slate-400"
                  }`}
                >
                  {b.name.replace("The ", "")}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
