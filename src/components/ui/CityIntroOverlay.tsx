"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Sparkles, ArrowDown, Globe } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

interface Props {
  isVisible: boolean;
  onExploreCity: () => void;
  onStayInOrbit: () => void;
}

export const CityIntroOverlay: React.FC<Props> = ({
  isVisible,
  onExploreCity,
  onStayInOrbit,
}) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-30 pointer-events-none flex flex-col justify-between p-6 sm:p-10"
        >
          {/* Top subtle intro */}
          <div className="pt-20 sm:pt-24 max-w-xl mx-auto text-center pointer-events-auto">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full pastel-card shadow-sm border border-white/90 mb-4"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              <span className="font-mono text-[11px] font-bold text-purple-700 tracking-wider uppercase">
                {PORTFOLIO_DATA.personal.tagline}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight leading-tight"
            >
              A World Built by Curiosity
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="font-sans text-sm sm:text-base text-slate-600 mt-3 max-w-md mx-auto leading-relaxed"
            >
              The interactive 3D digital world of <strong>Sonal Parmar</strong>—exploring software systems, AI pipelines, and human curiosity at DJSCE Mumbai.
            </motion.p>
          </div>

          {/* Bottom Call-to-Actions for Google Earth Zoom */}
          <div className="max-w-md mx-auto w-full text-center pointer-events-auto pb-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="pastel-card p-5 rounded-3xl shadow-xl border border-white/95 space-y-3"
            >
              <div className="flex flex-col sm:flex-row items-center gap-2.5">
                {/* Primary Google Earth Zoom Transition Button */}
                <button
                  onClick={onExploreCity}
                  className="w-full sm:flex-1 py-3.5 px-5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-display font-bold text-xs shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2 transition-all active:scale-95 group"
                >
                  <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                  <span>Land & Explore City</span>
                </button>

                {/* Secondary Orbit View Button */}
                <button
                  onClick={onStayInOrbit}
                  className="w-full sm:w-auto py-3.5 px-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-display font-semibold text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm active:scale-95"
                >
                  <Globe className="w-3.5 h-3.5 text-purple-600" />
                  <span>Stay in Orbit</span>
                </button>
              </div>

              <p className="font-mono text-[10px] text-slate-400">
                Tip: You can rotate the globe freely with your mouse or finger gestures
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
