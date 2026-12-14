"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, PerformanceMonitor } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { PORTFOLIO_DATA, LocationId } from "@/data/portfolioData";
import { GlobeTerrain } from "./GlobeTerrain";
import { GlobeLandmarks } from "./GlobeLandmarks";
import {
  getLocationCameraTarget,
  getResponsiveOrbitDistance,
  sampleFlyoverPose,
} from "./globeMath";

interface MiniatureGlobeSceneProps {
  activeLocationId: LocationId | null;
  onSelectLocation: (id: LocationId) => void;
  zoomSignal: { dir: "in" | "out"; nonce: number } | null;
  resetSignal: number;
  isTourActive: boolean;
  onStopTour: () => void;
}

interface CameraRigProps {
  activeLocationId: LocationId | null;
  isDraggingRef: React.MutableRefObject<boolean>;
  reducedMotion: boolean;
  zoomSignal: { dir: "in" | "out"; nonce: number } | null;
  resetSignal: number;
  isTourActive: boolean;
  onStopTour: () => void;
}

const CameraAndControlsRig: React.FC<CameraRigProps> = ({
  activeLocationId,
  isDraggingRef,
  reducedMotion,
  zoomSignal,
  resetSignal,
  isTourActive,
  onStopTour,
}) => {
  const { camera, size } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);

  const isTransitioningRef = useRef(false);
  const introProgressRef = useRef(0);
  const introActiveRef = useRef(!reducedMotion);
  const tourElapsedRef = useRef(0);

  const desiredPosRef = useRef(new THREE.Vector3(2.2, 3.3, 9.8));
  const desiredTargetRef = useRef(new THREE.Vector3(0, 0, 0));
  const prevLocationRef = useRef<LocationId | null>(null);
  const didInitFramingRef = useRef(false);

  // Reusable scratch vectors to keep 0 allocations inside useFrame
  const tempCurDir = useMemo(() => new THREE.Vector3(), []);
  const tempDesDir = useMemo(() => new THREE.Vector3(), []);
  const tempIntroStart = useMemo(() => new THREE.Vector3(), []);
  const tempIntroEnd = useMemo(() => new THREE.Vector3(), []);

  // Responsive starting camera distance on mount (starts slightly wide and performs smooth video-style fly-in)
  useEffect(() => {
    if (didInitFramingRef.current || size.height === 0) return;
    didInitFramingRef.current = true;
    const aspect = size.width / size.height;
    const orbitDist = getResponsiveOrbitDistance(aspect, 44);
    const wideDist = reducedMotion ? orbitDist : orbitDist * 1.28;
    camera.position.set(0.4, 2.0, 12.0).normalize().multiplyScalar(wideDist);
    desiredPosRef.current.set(2.2, 3.3, 9.8).normalize().multiplyScalar(orbitDist);
    introActiveRef.current = !reducedMotion;
    introProgressRef.current = 0;
  }, [size.width, size.height, camera, reducedMotion]);

  // Smooth spherical horizon-skim fly-to when activeLocationId changes
  useEffect(() => {
    const aspect = size.height > 0 ? size.width / size.height : 1.5;
    const baseOrbitDist = getResponsiveOrbitDistance(aspect, 44);

    if (activeLocationId) {
      introActiveRef.current = false;
      const loc = PORTFOLIO_DATA.globeLocations.find((l) => l.id === activeLocationId);
      if (loc) {
        const focusDist = aspect < 0.85 ? 8.8 : 6.65;
        const { position, target } = getLocationCameraTarget(loc.lat, loc.lon, focusDist);

        // On desktop viewports, shift camera rightwards so the zoomed landmark sits cleanly beside the dialogue card
        if (typeof window !== "undefined" && window.innerWidth >= 768) {
          const forward = target.clone().sub(position).normalize();
          const worldUp = new THREE.Vector3(0, 1, 0);
          const camRight = new THREE.Vector3().crossVectors(forward, worldUp);
          if (camRight.lengthSq() > 0.001) {
            camRight.normalize();
            target.addScaledVector(camRight, 0.92);
            position.addScaledVector(camRight, 0.48);
          }
        }

        desiredPosRef.current.copy(position);
        desiredTargetRef.current.copy(target);
        isTransitioningRef.current = true;
      }
    } else if (prevLocationRef.current !== null) {
      // Closing a dialogue preserves viewing orientation while zooming cleanly back to orbit radius
      const currentDir = camera.position.clone();
      if (currentDir.lengthSq() < 0.01) currentDir.set(0.2, 0.3, 1);
      currentDir.normalize().multiplyScalar(baseOrbitDist);
      desiredPosRef.current.copy(currentDir);
      desiredTargetRef.current.set(0, 0, 0);
      isTransitioningRef.current = true;
    }
    prevLocationRef.current = activeLocationId;
  }, [activeLocationId, camera, size.width, size.height]);

  // Zoom button pulses
  useEffect(() => {
    if (!zoomSignal) return;
    introActiveRef.current = false;
    onStopTour();
    const dist = camera.position.length();
    const factor = zoomSignal.dir === "in" ? 0.84 : 1.18;
    const clamped = THREE.MathUtils.clamp(dist * factor, 5.4, 21.0);
    desiredPosRef.current.copy(camera.position).normalize().multiplyScalar(clamped);
    desiredTargetRef.current.set(0, 0, 0);
    isTransitioningRef.current = true;
  }, [zoomSignal, camera, onStopTour]);

  // Reset orbit
  useEffect(() => {
    if (resetSignal === 0) return;
    introActiveRef.current = false;
    const aspect = size.height > 0 ? size.width / size.height : 1.5;
    const dist = getResponsiveOrbitDistance(aspect, 44);
    desiredPosRef.current.set(2.2, 3.3, 9.8).normalize().multiplyScalar(dist);
    desiredTargetRef.current.set(0, 0, 0);
    isTransitioningRef.current = true;
  }, [resetSignal, size.width, size.height]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const controls = controlsRef.current;
    if (!controls) return;

    const aspect = size.height > 0 ? size.width / size.height : 1.5;
    const baseOrbitDist = getResponsiveOrbitDistance(aspect, 44);

    // 1. Opening Video-Style Smooth Fly-In (00:00 -> 00:02.5)
    if (introActiveRef.current && !isDraggingRef.current && !activeLocationId && !isTourActive) {
      introProgressRef.current = Math.min(1, introProgressRef.current + dt * 0.42);
      const p = introProgressRef.current;
      const eased = 1 - Math.pow(1 - p, 3);

      tempIntroStart.set(0.4, 2.0, 12.0).normalize().multiplyScalar(baseOrbitDist * 1.28);
      tempIntroEnd.set(2.2, 3.3, 9.8).normalize().multiplyScalar(baseOrbitDist);

      tempCurDir.copy(tempIntroStart).normalize().lerp(tempIntroEnd.clone().normalize(), eased).normalize();
      const radius = THREE.MathUtils.lerp(baseOrbitDist * 1.28, baseOrbitDist, eased);
      camera.position.copy(tempCurDir.multiplyScalar(radius));
      controls.target.set(0, 0, 0);

      if (p >= 1) {
        introActiveRef.current = false;
      }
    }
    // 2. Continuous Video-Style Horizon Flyover Tour Mode
    else if (isTourActive && !activeLocationId && !isDraggingRef.current && !reducedMotion) {
      tourElapsedRef.current += dt;
      const tourDist = aspect < 0.85 ? 8.8 : 6.15;
      const pose = sampleFlyoverPose(tourElapsedRef.current, tourDist);
      const alpha = 1 - Math.exp(-3.2 * dt);

      tempCurDir.copy(camera.position).normalize();
      tempDesDir.copy(pose.position).normalize();
      tempCurDir.lerp(tempDesDir, alpha).normalize();
      const nextDist = THREE.MathUtils.lerp(camera.position.length(), pose.position.length(), alpha);

      camera.position.copy(tempCurDir.multiplyScalar(nextDist));
      controls.target.lerp(pose.target, alpha);
    }
    // 3. Smooth Spherical Arc Fly-To Selected Landmark or Return to Orbit
    else if (isTransitioningRef.current && !isDraggingRef.current) {
      const alpha = 1 - Math.exp(-4.6 * dt);

      tempCurDir.copy(camera.position).normalize();
      tempDesDir.copy(desiredPosRef.current).normalize();
      tempCurDir.lerp(tempDesDir, alpha).normalize();

      const nextRadius = THREE.MathUtils.lerp(
        camera.position.length(),
        desiredPosRef.current.length(),
        alpha
      );
      camera.position.copy(tempCurDir.multiplyScalar(nextRadius));
      controls.target.lerp(desiredTargetRef.current, alpha);

      if (
        camera.position.distanceTo(desiredPosRef.current) < 0.045 &&
        controls.target.distanceTo(desiredTargetRef.current) < 0.045
      ) {
        camera.position.copy(desiredPosRef.current);
        controls.target.copy(desiredTargetRef.current);
        isTransitioningRef.current = false;
      }
    }

    controls.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableDamping
      dampingFactor={0.055}
      rotateSpeed={0.68}
      zoomSpeed={0.85}
      minDistance={5.4}
      maxDistance={21.5}
      autoRotate={
        !activeLocationId &&
        !isDraggingRef.current &&
        !introActiveRef.current &&
        !isTourActive &&
        !reducedMotion
      }
      autoRotateSpeed={0.55}
      onStart={() => {
        isDraggingRef.current = true;
        isTransitioningRef.current = false;
        introActiveRef.current = false;
        if (isTourActive) onStopTour();
        document.body.style.cursor = "grabbing";
      }}
      onEnd={() => {
        isDraggingRef.current = false;
        document.body.style.cursor = "grab";
      }}
    />
  );
};

interface WorldRootProps {
  activeLocationId: LocationId | null;
  onSelectLocation: (id: LocationId) => void;
  reducedMotion: boolean;
}

const FloatingPlanetWorld: React.FC<WorldRootProps> = ({
  activeLocationId,
  onSelectLocation,
  reducedMotion,
}) => {
  const worldRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (reducedMotion || !worldRef.current) return;
    worldRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.85) * 0.06;
  });

  return (
    <group ref={worldRef}>
      <GlobeTerrain reducedMotion={reducedMotion} />
      <GlobeLandmarks
        activeLocationId={activeLocationId}
        onSelectLocation={onSelectLocation}
        reducedMotion={reducedMotion}
      />
    </group>
  );
};

function detectWebGL(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export const MiniatureGlobeScene: React.FC<MiniatureGlobeSceneProps> = ({
  activeLocationId,
  onSelectLocation,
  zoomSignal,
  resetSignal,
  isTourActive,
  onStopTour,
}) => {
  const [dpr, setDpr] = useState<number>(1.5);
  const [isTabHidden, setIsTabHidden] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [webglAvailable, setWebglAvailable] = useState<boolean>(true);
  const isDraggingRef = useRef<boolean>(false);

  useEffect(() => {
    setWebglAvailable(detectWebGL());

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionQuery.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    motionQuery.addEventListener("change", onMotionChange);

    const onVisibilityChange = () => setIsTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  if (!webglAvailable) {
    return (
      <div className="w-full h-full flex items-center justify-center p-6 bg-gradient-to-b from-[#8ECDF9] via-[#CFEBFB] to-[#FAF1D8]">
        <div className="max-w-lg w-full bg-white/95 rounded-3xl p-7 shadow-xl border border-white text-center space-y-5">
          <div className="w-20 h-20 rounded-full bg-sky-200 mx-auto flex items-center justify-center text-4xl shadow-inner">
            🌍
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-slate-900">
              Sonal Parmar — Interactive Digital World
            </h2>
            <p className="font-sans text-xs text-slate-600 mt-1">
              WebGL is unavailable on this browser, so here is direct access to every landmark on the planet.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
            {PORTFOLIO_DATA.globeLocations.map((loc) => (
              <button
                key={loc.id}
                onClick={() => onSelectLocation(loc.id)}
                className="p-3.5 rounded-2xl bg-slate-50 hover:bg-purple-50 border border-slate-200 hover:border-purple-300 transition-all text-left"
              >
                <span className="font-display font-bold text-xs text-slate-900 block">
                  {loc.name}
                </span>
                <span className="font-sans text-[11px] text-slate-500 line-clamp-1">
                  {loc.subtitle}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full cursor-grab active:cursor-grabbing select-none">
      <Canvas
        shadows
        dpr={[1, dpr]}
        frameloop={isTabHidden ? "never" : "always"}
        camera={{ position: [0.4, 2.0, 12.8], fov: 44, near: 0.1, far: 120 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <color attach="background" args={["#BFE6FC"]} />
        <fog attach="fog" args={["#D7EFFC", 18, 38]} />

        <PerformanceMonitor
          onDecline={() => setDpr(1)}
          onIncline={() => setDpr(Math.min(window.devicePixelRatio || 1.5, 1.75))}
        />

        {/* Warm Daylight + Sky Hemisphere Lighting matching reference */}
        <ambientLight intensity={1.15} color="#FFFFFF" />
        <hemisphereLight args={["#F5FAFF", "#FCE9CF", 0.95]} />
        <directionalLight
          position={[8, 12, 9]}
          intensity={1.4}
          color="#FFF7E6"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-near={2}
          shadow-camera-far={28}
          shadow-camera-left={-6}
          shadow-camera-right={6}
          shadow-camera-top={6}
          shadow-camera-bottom={-6}
          shadow-bias={-0.0005}
        />
        <directionalLight position={[-9, -4, -8]} intensity={0.45} color="#E6E1FA" />

        <FloatingPlanetWorld
          activeLocationId={activeLocationId}
          onSelectLocation={onSelectLocation}
          reducedMotion={reducedMotion}
        />

        <CameraAndControlsRig
          activeLocationId={activeLocationId}
          isDraggingRef={isDraggingRef}
          reducedMotion={reducedMotion}
          zoomSignal={zoomSignal}
          resetSignal={resetSignal}
          isTourActive={isTourActive}
          onStopTour={onStopTour}
        />
      </Canvas>
    </div>
  );
};
