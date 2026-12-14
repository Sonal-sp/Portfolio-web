"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";
import { LocationId } from "@/data/portfolioData";
import { WorldOverlayUI } from "@/components/world/WorldOverlayUI";

const MiniatureGlobeScene = dynamic(
  () =>
    import("@/components/world/MiniatureGlobeScene").then(
      (mod) => mod.MiniatureGlobeScene
    ),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-[#8ECDF9] via-[#CFEBFB] to-[#FAF1D8]">
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-sky-300 via-sky-200 to-violet-200 shadow-lg animate-pulse" />
      </div>
    ),
  }
);

const DialogueContainer = dynamic(
  () =>
    import("@/components/dialogue/DialogueContainer").then(
      (mod) => mod.DialogueContainer
    ),
  { ssr: false }
);

export default function Home() {
  const [activeLocationId, setActiveLocationId] = useState<LocationId | null>(null);
  const [zoomSignal, setZoomSignal] = useState<{ dir: "in" | "out"; nonce: number } | null>(null);
  const [resetSignal, setResetSignal] = useState<number>(0);
  const [isTourActive, setIsTourActive] = useState<boolean>(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioOscsRef = useRef<OscillatorNode[]>([]);
  const gainRef = useRef<GainNode | null>(null);

  const toggleAudio = useCallback(() => {
    if (!isAudioPlaying) {
      try {
        const AudioContextClass =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioContextClass();
        audioCtxRef.current = ctx;

        const freqs = [261.63, 329.63, 392.0, 493.88];
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(520, ctx.currentTime);

        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.02, ctx.currentTime + 2.2);

        const oscs: OscillatorNode[] = freqs.map((freq) => {
          const osc = ctx.createOscillator();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          osc.connect(filter);
          osc.start();
          return osc;
        });

        filter.connect(gain);
        gain.connect(ctx.destination);

        audioOscsRef.current = oscs;
        gainRef.current = gain;
        setIsAudioPlaying(true);
      } catch {
        setIsAudioPlaying(false);
      }
    } else {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.exponentialRampToValueAtTime(
          0.0001,
          audioCtxRef.current.currentTime + 0.6
        );
        const ctx = audioCtxRef.current;
        const oscs = audioOscsRef.current;
        setTimeout(() => {
          oscs.forEach((o) => {
            try {
              o.stop();
            } catch {
              // ignore already stopped
            }
          });
          if (ctx.state !== "closed") ctx.close();
        }, 650);
      }
      setIsAudioPlaying(false);
    }
  }, [isAudioPlaying]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close();
      }
    };
  }, []);

  const handleSelectLocation = useCallback((id: LocationId) => {
    setIsTourActive(false);
    setActiveLocationId(id);
  }, []);

  const handleCloseDialogue = useCallback(() => {
    setActiveLocationId(null);
  }, []);

  const handleZoom = useCallback((dir: "in" | "out") => {
    setZoomSignal((prev) => ({ dir, nonce: (prev?.nonce ?? 0) + 1 }));
  }, []);

  const handleResetOrbit = useCallback(() => {
    setIsTourActive(false);
    setActiveLocationId(null);
    setResetSignal((n) => n + 1);
  }, []);

  const handleToggleTour = useCallback(() => {
    setActiveLocationId(null);
    setIsTourActive((prev) => !prev);
  }, []);

  const handleStopTour = useCallback(() => {
    setIsTourActive(false);
  }, []);

  return (
    <main className="relative w-screen h-[100dvh] overflow-hidden bg-[#BFE6FC]">
      {/* THE GLOBE — Central Portfolio Interface */}
      <MiniatureGlobeScene
        activeLocationId={activeLocationId}
        onSelectLocation={handleSelectLocation}
        zoomSignal={zoomSignal}
        resetSignal={resetSignal}
        isTourActive={isTourActive}
        onStopTour={handleStopTour}
      />

      {/* Minimal Ambient Controls & Always-Accessible Social Links */}
      <WorldOverlayUI
        activeLocationId={activeLocationId}
        onSelectLocation={handleSelectLocation}
        onBackToGlobe={handleCloseDialogue}
        onZoom={handleZoom}
        onResetOrbit={handleResetOrbit}
        isAudioPlaying={isAudioPlaying}
        onToggleAudio={toggleAudio}
        isTourActive={isTourActive}
        onToggleTour={handleToggleTour}
      />

      {/* Floating Location Dialogue Panel */}
      <DialogueContainer
        activeLocationId={activeLocationId}
        onClose={handleCloseDialogue}
        onSelectLocation={handleSelectLocation}
      />
    </main>
  );
}
