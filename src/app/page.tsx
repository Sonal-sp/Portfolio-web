"use client";

import React, { useState, useRef } from "react";
import { CityCanvas } from "@/components/canvas/CityCanvas";
import { CityNavigation } from "@/components/ui/CityNavigation";
import { CityIntroOverlay } from "@/components/ui/CityIntroOverlay";
import { BuildingModalContainer } from "@/components/modals/BuildingModalContainer";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Sparkles, ArrowDown, Compass, Github, Mail, Globe } from "lucide-react";

// In-depth sections for scrollable reading experience below the 3D City
import { OriginsSection } from "@/components/sections/OriginsSection";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { HowIThinkSection } from "@/components/sections/HowIThinkSection";
import { ConstellationsSection } from "@/components/sections/ConstellationsSection";
import { MissionsSection } from "@/components/sections/MissionsSection";
import { ThoughtArchiveSection } from "@/components/sections/ThoughtArchiveSection";
import { CurrentlyExploringSection } from "@/components/sections/CurrentlyExploringSection";
import { FailureLogSection } from "@/components/sections/FailureLogSection";
import { VisionSection } from "@/components/sections/VisionSection";
import { LifeTimelineSection } from "@/components/sections/LifeTimelineSection";
import { GitHubSection } from "@/components/sections/GitHubSection";
import { BeyondEngineeringSection } from "@/components/sections/BeyondEngineeringSection";
import { NextMissionSection } from "@/components/sections/NextMissionSection";
import { Footer } from "@/components/ui/Footer";

export default function Home() {
  const [viewMode, setViewMode] = useState<"orbit" | "street" | "building">("orbit");
  const [activeBuildingId, setActiveBuildingId] = useState<string | null>(null);
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);

  // Web Audio Context for peaceful pastel chords
  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioNodesRef = useRef<OscillatorNode[]>([]);
  const gainRef = useRef<GainNode | null>(null);

  const toggleAudio = () => {
    if (!isAudioPlaying) {
      try {
        const AudioContextClass =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioContextClass();
        audioCtxRef.current = ctx;

        // Warm, peaceful pentatonic pastel chords (C4, E4, G4, B4)
        const freqs = [261.63, 329.63, 392.0, 493.88];
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(600, ctx.currentTime);

        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.025, ctx.currentTime + 3);

        const oscs: OscillatorNode[] = [];
        freqs.forEach((freq) => {
          const osc = ctx.createOscillator();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          osc.connect(filter);
          osc.start();
          oscs.push(osc);
        });

        filter.connect(gain);
        gain.connect(ctx.destination);

        audioNodesRef.current = oscs;
        gainRef.current = gain;
        setIsAudioPlaying(true);
      } catch (e) {
        console.warn("AudioContext error", e);
      }
    } else {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 1);
        setTimeout(() => {
          audioNodesRef.current.forEach((osc) => osc.stop());
          audioCtxRef.current?.close();
          setIsAudioPlaying(false);
        }, 1000);
      } else {
        setIsAudioPlaying(false);
      }
    }
  };

  const handleSelectBuilding = (buildingId: string) => {
    setActiveBuildingId(buildingId || null);
    if (buildingId) {
      setViewMode("building");
    }
  };

  const handleCloseModal = () => {
    setActiveBuildingId(null);
    setViewMode("street");
  };

  const handleExploreCity = () => {
    setShowIntro(false);
    setViewMode("street");
  };

  const handleStayInOrbit = () => {
    setShowIntro(false);
    setViewMode("orbit");
  };

  const buildingIcons: Record<string, string> = {
    "curiosity-house": "🏡",
    "museum-of-curiosity": "🏛️",
    "editorial-studio": "✍️",
    "discovery-lab": "🔬",
    "post-office": "📮",
  };

  return (
    <main className="relative min-h-screen bg-sky-200 text-slate-900 selection:bg-purple-200 selection:text-slate-900">
      {/* 1. Top Navigation Bar */}
      <CityNavigation
        viewMode={viewMode}
        onViewModeChange={(m) => {
          setViewMode(m);
          if (m === "orbit") setActiveBuildingId(null);
        }}
        activeBuildingId={activeBuildingId}
        onSelectBuilding={handleSelectBuilding}
        isAudioPlaying={isAudioPlaying}
        onToggleAudio={toggleAudio}
      />

      {/* 2. Fullscreen 3D Miniature City & Stylized Globe */}
      <section className="relative w-full h-screen overflow-hidden">
        <CityCanvas
          activeBuildingId={activeBuildingId}
          onSelectBuilding={handleSelectBuilding}
          viewMode={viewMode}
          onViewModeChange={(m) => {
            setViewMode(m);
            if (m === "orbit") setActiveBuildingId(null);
          }}
        />

        {/* Initial Cinematic Intro Overlay */}
        <CityIntroOverlay
          isVisible={showIntro}
          onExploreCity={handleExploreCity}
          onStayInOrbit={handleStayInOrbit}
        />

        {/* Bottom Quick Teleport Dock (When intro dismissed) */}
        {!showIntro && (
          <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-20 pointer-events-auto max-w-xl w-[92%] sm:w-auto">
            <div className="pastel-card p-2 rounded-2xl shadow-xl border border-white/95 flex items-center justify-center gap-1.5 overflow-x-auto">
              {PORTFOLIO_DATA.cityBuildings.map((b) => {
                const isActive = activeBuildingId === b.id;
                return (
                  <button
                    key={b.id}
                    onClick={() => handleSelectBuilding(b.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-display font-semibold flex items-center gap-1.5 transition-all shrink-0 ${
                      isActive
                        ? "bg-purple-600 text-white shadow-sm shadow-purple-500/25"
                        : "bg-white/80 text-slate-700 hover:bg-white hover:text-purple-700 border border-slate-200/60"
                    }`}
                  >
                    <span>{buildingIcons[b.id] || "📍"}</span>
                    <span>{b.name.replace("The ", "")}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* 3. Building Interior Modals */}
      <BuildingModalContainer
        activeBuildingId={activeBuildingId}
        onClose={handleCloseModal}
        onSwitchBuilding={handleSelectBuilding}
      />

      {/* 4. Smooth Transition Anchor to In-Depth Written Sections */}
      <div className="relative py-12 px-6 text-center bg-gradient-to-b from-sky-200 to-sky-100">
        <div className="max-w-2xl mx-auto space-y-3">
          <span className="font-mono text-xs font-bold text-purple-700 uppercase tracking-widest px-3 py-1 rounded-full bg-purple-100/70 border border-purple-200">
            IN-DEPTH ARCHIVES & TELEMETRY
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
            Want to read the full engineering telemetry?
          </h2>
          <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed">
            Scroll below to explore verified origins, engineering manifesto, systems architectures, project post-mortems, and life timeline.
          </p>
          <div className="pt-2 flex justify-center">
            <div className="w-8 h-8 rounded-full bg-white border border-slate-200 text-purple-600 flex items-center justify-center shadow-sm animate-bounce">
              <ArrowDown className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* 5. In-Depth Scrollable Archives */}
      <div className="bg-slate-950 text-starlight-100">
        <OriginsSection />
        <ManifestoSection />
        <HowIThinkSection />
        <ConstellationsSection />
        <MissionsSection />
        <ThoughtArchiveSection />
        <CurrentlyExploringSection />
        <FailureLogSection />
        <VisionSection />
        <LifeTimelineSection />
        <GitHubSection />
        <BeyondEngineeringSection />
        <NextMissionSection />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
