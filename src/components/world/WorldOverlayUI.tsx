"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ArrowLeft,
  Volume2,
  VolumeX,
  MapPin,
  Plane,
  Pause,
} from "lucide-react";
import { PORTFOLIO_DATA, LocationId } from "@/data/portfolioData";

interface WorldOverlayUIProps {
  activeLocationId: LocationId | null;
  onSelectLocation: (id: LocationId) => void;
  onBackToGlobe: () => void;
  onZoom: (dir: "in" | "out") => void;
  onResetOrbit: () => void;
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
  isTourActive: boolean;
  onToggleTour: () => void;
}

export const WorldOverlayUI: React.FC<WorldOverlayUIProps> = ({
  activeLocationId,
  onSelectLocation,
  onBackToGlobe,
  onZoom,
  onResetOrbit,
  isAudioPlaying,
  onToggleAudio,
  isTourActive,
  onToggleTour,
}) => {
  const [compassOpen, setCompassOpen] = useState(false);

  return (
    <div className="fixed inset-0 z-20 pointer-events-none select-none">
      {/* TOP LEFT: Minimal Identity Chip + Desktop Back to Globe when zoomed */}
      <div className="absolute top-4 left-4 sm:top-5 sm:left-5 flex items-center gap-2 pointer-events-auto">
        <button
          type="button"
          onClick={onResetOrbit}
          className="px-3.5 py-2 rounded-2xl bg-white/88 backdrop-blur-md border border-white shadow-sm hover:shadow-md flex items-center gap-2 transition-all active:scale-95"
          title="Return to home orbit"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-violet-500 animate-pulse" />
          <span className="font-display font-bold text-xs text-slate-900 tracking-tight">
            {PORTFOLIO_DATA.personal.name}
          </span>
        </button>

        <AnimatePresence>
          {activeLocationId && (
            <motion.button
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              type="button"
              onClick={onBackToGlobe}
              className="hidden md:inline-flex px-3 py-2 rounded-2xl bg-slate-900 text-white font-display font-semibold text-xs shadow-md hover:bg-slate-800 items-center gap-1.5 transition-all active:scale-95"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Globe</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* TOP RIGHT: Flyover Tour Button, Sound Toggle & Compact Locations Drawer */}
      <div className="absolute top-4 right-4 sm:top-5 sm:right-5 flex flex-col items-end gap-2 pointer-events-auto">
        <div className="flex items-center gap-1.5 sm:gap-2">
          {!activeLocationId && (
            <button
              type="button"
              onClick={onToggleTour}
              aria-label={isTourActive ? "Pause Flyover Tour" : "Start Flyover Tour"}
              title={isTourActive ? "Pause Horizon Flyover Tour" : "Horizon Flyover Tour"}
              className={`px-3 py-2 rounded-2xl backdrop-blur-md border shadow-sm hover:shadow-md flex items-center gap-1.5 font-display font-semibold text-xs transition-all active:scale-95 ${
                isTourActive
                  ? "bg-violet-600 text-white border-violet-500"
                  : "bg-white/88 text-slate-700 border-white hover:text-violet-700"
              }`}
            >
              {isTourActive ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Touring</span>
                </>
              ) : (
                <>
                  <Plane className="w-3.5 h-3.5 text-violet-600" />
                  <span className="hidden sm:inline">Flyover</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onToggleAudio}
            aria-label={isAudioPlaying ? "Mute ambient sound" : "Play ambient sound"}
            title={isAudioPlaying ? "Mute ambient chime" : "Play soft ambient chime"}
            className="w-9 h-9 rounded-2xl bg-white/88 backdrop-blur-md border border-white shadow-sm hover:shadow-md flex items-center justify-center text-slate-600 hover:text-violet-600 transition-all active:scale-95"
          >
            {isAudioPlaying ? (
              <Volume2 className="w-4 h-4 text-violet-600" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setCompassOpen((prev) => !prev)}
            className="px-3.5 py-2 rounded-2xl bg-white/88 backdrop-blur-md border border-white shadow-sm hover:shadow-md flex items-center gap-1.5 font-display font-semibold text-xs text-slate-700 hover:text-violet-700 transition-all active:scale-95"
            aria-expanded={compassOpen}
          >
            <Compass className="w-4 h-4 text-violet-600" />
            <span>Locations</span>
          </button>
        </div>

        <AnimatePresence>
          {compassOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className="w-56 p-2 rounded-2xl bg-white/94 backdrop-blur-xl border border-white shadow-xl space-y-1"
            >
              {PORTFOLIO_DATA.globeLocations.map((loc) => {
                const isSelected = activeLocationId === loc.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => {
                      onSelectLocation(loc.id);
                      setCompassOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl flex items-center justify-between gap-2 transition-colors ${
                      isSelected
                        ? "bg-violet-50 text-violet-900"
                        : "hover:bg-slate-50 text-slate-700"
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: loc.accentColor }}
                      />
                      <span className="font-display font-semibold text-xs truncate">
                        {loc.name}
                      </span>
                    </div>
                    <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* BOTTOM LEFT: Minimal, Always-Accessible Social Profile Icons */}
      <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 flex items-center gap-2 pointer-events-auto">
        {/* GitHub */}
        <motion.a
          whileHover={{ y: -3, scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          href={PORTFOLIO_DATA.personal.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub Profile"
          className="group relative w-10 h-10 rounded-2xl bg-white/90 backdrop-blur-md border border-white shadow-sm hover:shadow-md flex items-center justify-center text-slate-800 hover:text-black transition-colors"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-lg bg-slate-900 text-white font-mono text-[10px] whitespace-nowrap shadow">
            GitHub
          </span>
        </motion.a>

        {/* LinkedIn */}
        <motion.a
          whileHover={{ y: -3, scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          href={PORTFOLIO_DATA.personal.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn Profile"
          className="group relative w-10 h-10 rounded-2xl bg-white/90 backdrop-blur-md border border-white shadow-sm hover:shadow-md flex items-center justify-center text-[#0A66C2] transition-colors"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-lg bg-slate-900 text-white font-mono text-[10px] whitespace-nowrap shadow">
            LinkedIn
          </span>
        </motion.a>

        {/* LeetCode */}
        <motion.a
          whileHover={{ y: -3, scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          href={PORTFOLIO_DATA.personal.leetcode}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LeetCode Profile"
          className="group relative w-10 h-10 rounded-2xl bg-white/90 backdrop-blur-md border border-white shadow-sm hover:shadow-md flex items-center justify-center text-[#EA8C1B] transition-colors"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
            <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
          </svg>
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-lg bg-slate-900 text-white font-mono text-[10px] whitespace-nowrap shadow">
            LeetCode
          </span>
        </motion.a>
      </div>

      {/* BOTTOM CENTER: Subtle non-intrusive interaction whisper when idle */}
      <AnimatePresence>
        {!activeLocationId && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="hidden sm:flex absolute bottom-5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/95 shadow-sm pointer-events-none"
          >
            <span className="font-mono text-[10px] text-slate-600 tracking-wide">
              {isTourActive
                ? "Horizon Flyover active • Drag anywhere or click a landmark to take control"
                : "Drag to rotate • Scroll to zoom • Click a building to explore"}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BOTTOM RIGHT: Compact Zoom & Orbit Reset Controls */}
      {!activeLocationId && (
        <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 flex flex-col gap-1.5 pointer-events-auto">
          <button
            type="button"
            onClick={() => onZoom("in")}
            aria-label="Zoom In"
            title="Zoom In"
            className="w-9 h-9 rounded-2xl bg-white/90 backdrop-blur-md border border-white shadow-sm hover:shadow-md flex items-center justify-center text-slate-700 hover:text-violet-600 transition-all active:scale-95"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onZoom("out")}
            aria-label="Zoom Out"
            title="Zoom Out"
            className="w-9 h-9 rounded-2xl bg-white/90 backdrop-blur-md border border-white shadow-sm hover:shadow-md flex items-center justify-center text-slate-700 hover:text-violet-600 transition-all active:scale-95"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onResetOrbit}
            aria-label="Reset Orbit View"
            title="Reset Globe View"
            className="w-9 h-9 rounded-2xl bg-white/90 backdrop-blur-md border border-white shadow-sm hover:shadow-md flex items-center justify-center text-slate-700 hover:text-violet-600 transition-all active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
