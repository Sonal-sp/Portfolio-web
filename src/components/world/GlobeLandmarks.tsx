"use client";

import React, { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame, ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { PORTFOLIO_DATA, GlobeLocation, LocationId } from "@/data/portfolioData";
import { GLOBE_RADIUS, latLonToVector3, getSurfaceQuaternion } from "./globeMath";

interface GlobeLandmarksProps {
  activeLocationId: LocationId | null;
  onSelectLocation: (id: LocationId) => void;
  reducedMotion: boolean;
}

interface LandmarkItemProps {
  location: GlobeLocation;
  isActive: boolean;
  isHovered: boolean;
  reducedMotion: boolean;
  onHover: (id: LocationId | null) => void;
  onSelect: (id: LocationId) => void;
}

const LandmarkWrapper: React.FC<LandmarkItemProps> = ({
  location,
  isActive,
  isHovered,
  reducedMotion,
  onHover,
  onSelect,
}) => {
  const animRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const prop1Ref = useRef<THREE.Group>(null);
  const prop2Ref = useRef<THREE.Group>(null);
  const charRef = useRef<THREE.Group>(null);

  const { pos, quat } = useMemo(() => {
    const p = latLonToVector3(location.lat, location.lon, GLOBE_RADIUS + 0.09);
    const q = getSurfaceQuaternion(p);
    return { pos: p, quat: q };
  }, [location.lat, location.lon]);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    if (animRef.current) {
      const targetScale = isHovered ? 1.13 : isActive ? 1.07 : 1.0;
      const s = THREE.MathUtils.lerp(animRef.current.scale.x, targetScale, dt * 10);
      animRef.current.scale.setScalar(s);
    }

    if (ringRef.current) {
      const targetRing = isHovered || isActive ? 1.16 + Math.sin(t * 4) * 0.06 : 0.92;
      const s = THREE.MathUtils.lerp(ringRef.current.scale.x, targetRing, dt * 8);
      ringRef.current.scale.set(s, s, 1);
    }

    if (reducedMotion) return;

    if (prop1Ref.current) {
      if (location.id === "project-city") {
        prop1Ref.current.rotation.y = t * 1.15;
        prop1Ref.current.position.y = 1.24 + Math.sin(t * 2.3) * 0.04;
      } else if (location.id === "ai-research-lab") {
        prop1Ref.current.rotation.y = t * 0.95;
      } else if (location.id === "developer-workspace") {
        prop1Ref.current.position.y = 0.28 + Math.sin(t * 2.6) * 0.045;
        prop1Ref.current.rotation.y = Math.sin(t * 1.2) * 0.25;
      } else if (location.id === "about-me") {
        prop1Ref.current.position.y = 0.68 + Math.sin(t * 1.8) * 0.04;
      } else if (location.id === "contact-station") {
        prop1Ref.current.rotation.y = t * 1.4;
        prop1Ref.current.rotation.z = Math.sin(t * 1.5) * 0.15;
      }
    }

    if (prop2Ref.current) {
      if (location.id === "project-city") {
        prop2Ref.current.rotation.y = -t * 0.6;
      } else if (location.id === "contact-station") {
        prop2Ref.current.position.y = 0.65 + Math.sin(t * 2.4) * 0.04;
        prop2Ref.current.rotation.y = Math.sin(t * 1.2) * 0.3;
      } else if (location.id === "ai-research-lab") {
        prop2Ref.current.rotation.y = t * 0.75;
      }
    }

    if (charRef.current) {
      const bounceSpeed = isHovered ? 8.0 : 2.6;
      const bounceAmp = isHovered ? 0.065 : 0.02;
      charRef.current.position.y = Math.abs(Math.sin(t * bounceSpeed)) * bounceAmp;
      charRef.current.rotation.y = isHovered
        ? Math.sin(t * 6) * 0.32
        : Math.sin(t * 1.1) * 0.15;
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = "pointer";
    onHover(location.id);
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = "grab";
    onHover(null);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (e.delta > 6) return;
    onSelect(location.id);
  };

  return (
    <group position={pos} quaternion={quat}>
      <group
        ref={animRef}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        {/* Selection / Hover Ring */}
        <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
          <ringGeometry args={[0.56, 0.65, 32]} />
          <meshBasicMaterial
            color={location.accentColor}
            transparent
            opacity={isHovered || isActive ? 0.72 : 0.22}
          />
        </mesh>

        {/* ===================== A. PROJECT CITY ===================== */}
        {location.id === "project-city" && (
          <group>
            {/* Circular Stone Plaza Base */}
            <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.52, 0.56, 0.08, 24]} />
              <meshStandardMaterial color="#FAF3DD" roughness={0.65} flatShading />
            </mesh>
            {/* Central Tiered Exhibition Rotunda */}
            <mesh position={[-0.08, 0.24, 0.04]} castShadow>
              <cylinderGeometry args={[0.25, 0.28, 0.32, 16]} />
              <meshStandardMaterial color="#E6DFC8" roughness={0.55} flatShading />
            </mesh>
            <mesh position={[-0.08, 0.44, 0.04]} castShadow>
              <cylinderGeometry args={[0.21, 0.24, 0.12, 16]} />
              <meshStandardMaterial color="#DDD6FE" roughness={0.35} flatShading />
            </mesh>
            <mesh position={[-0.08, 0.5, 0.04]} castShadow>
              <sphereGeometry args={[0.2, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshStandardMaterial color="#8B5CF6" roughness={0.3} flatShading />
            </mesh>
            {/* Iconic Slender Champagne-Gold Observation Spire Tower (video silhouette hero!) */}
            <group position={[0.22, 0.08, -0.14]}>
              {/* Spread base legs */}
              <mesh position={[0, 0.18, 0]} castShadow>
                <cylinderGeometry args={[0.08, 0.16, 0.36, 4]} />
                <meshStandardMaterial color="#D6A85C" roughness={0.45} flatShading />
              </mesh>
              <mesh position={[0, 0.52, 0]} castShadow>
                <cylinderGeometry args={[0.035, 0.075, 0.38, 4]} />
                <meshStandardMaterial color="#DFBA74" roughness={0.4} flatShading />
              </mesh>
              <mesh position={[0, 0.85, 0]} castShadow>
                <cylinderGeometry args={[0.01, 0.03, 0.34, 6]} />
                <meshStandardMaterial color="#F3D899" roughness={0.3} />
              </mesh>
            </group>
            {/* Sky Blue Modern Wing */}
            <mesh position={[-0.31, 0.22, -0.15]} castShadow>
              <boxGeometry args={[0.19, 0.3, 0.19]} />
              <meshStandardMaterial color="#93C5FD" roughness={0.45} />
            </mesh>
            {/* Orbiting Accent Ring */}
            <group ref={prop2Ref} position={[-0.08, 0.46, 0.04]}>
              <mesh rotation={[Math.PI / 2.7, 0.2, 0]}>
                <torusGeometry args={[0.33, 0.016, 8, 32]} />
                <meshStandardMaterial color="#A78BFA" emissive="#8B5CF6" emissiveIntensity={0.25} />
              </mesh>
            </group>
            {/* Floating Crystal Prism Overhead */}
            <group ref={prop1Ref} position={[0.22, 1.24, -0.14]}>
              <mesh>
                <octahedronGeometry args={[0.085, 0]} />
                <meshStandardMaterial color="#C4B5FD" emissive="#7C3AED" emissiveIntensity={0.45} flatShading />
              </mesh>
            </group>
            {/* Visitor Figurine */}
            <group ref={charRef} position={[0.22, 0, 0.28]}>
              <mesh position={[0, 0.13, 0]} castShadow>
                <capsuleGeometry args={[0.045, 0.07, 4, 8]} />
                <meshStandardMaterial color="#7C3AED" roughness={0.5} />
              </mesh>
              <mesh position={[0, 0.23, 0]} castShadow>
                <sphereGeometry args={[0.05, 10, 10]} />
                <meshStandardMaterial color="#FDE68A" roughness={0.5} />
              </mesh>
            </group>
          </group>
        )}

        {/* ===================== B. DEVELOPER WORKSPACE ===================== */}
        {location.id === "developer-workspace" && (
          <group>
            <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.48, 0.52, 0.08, 24]} />
              <meshStandardMaterial color="#FAF5E4" roughness={0.65} flatShading />
            </mesh>
            {/* Tall Studio Clock-Tower Loft Silhouette */}
            <mesh position={[-0.14, 0.32, -0.12]} castShadow>
              <boxGeometry args={[0.24, 0.52, 0.24]} />
              <meshStandardMaterial color="#E6DFC5" roughness={0.55} />
            </mesh>
            <mesh position={[-0.14, 0.66, -0.12]} castShadow>
              <coneGeometry args={[0.19, 0.24, 4]} />
              <meshStandardMaterial color="#60A5FA" roughness={0.45} />
            </mesh>
            {/* Glowing Clock Face on Tower */}
            <mesh position={[-0.14, 0.48, 0.01]}>
              <cylinderGeometry args={[0.07, 0.07, 0.02, 12]} />
              <meshStandardMaterial color="#FFFFFF" emissive="#FEF08A" emissiveIntensity={0.3} />
            </mesh>
            {/* Workspace Terrace Pavilion */}
            <mesh position={[0.1, 0.21, -0.06]} castShadow>
              <boxGeometry args={[0.3, 0.26, 0.28]} />
              <meshStandardMaterial color="#DBEAFE" roughness={0.55} />
            </mesh>
            <mesh position={[0.1, 0.36, -0.06]} castShadow>
              <boxGeometry args={[0.35, 0.05, 0.32]} />
              <meshStandardMaterial color="#93C5FD" roughness={0.45} />
            </mesh>
            {/* Courtyard Developer Desk + Dual Glowing Monitors */}
            <mesh position={[0.08, 0.14, 0.21]} castShadow>
              <boxGeometry args={[0.32, 0.04, 0.16]} />
              <meshStandardMaterial color="#D6B08C" roughness={0.6} />
            </mesh>
            <mesh position={[0.02, 0.22, 0.17]} castShadow>
              <boxGeometry args={[0.14, 0.1, 0.02]} />
              <meshStandardMaterial color="#38BDF8" emissive="#0EA5E9" emissiveIntensity={0.5} />
            </mesh>
            <mesh position={[0.16, 0.22, 0.19]} rotation={[0, -0.25, 0]} castShadow>
              <boxGeometry args={[0.11, 0.09, 0.02]} />
              <meshStandardMaterial color="#A78BFA" emissive="#8B5CF6" emissiveIntensity={0.45} />
            </mesh>
            {/* Coding Programmer Character */}
            <group ref={charRef} position={[0.07, 0, 0.34]}>
              <mesh position={[0, 0.14, 0]} castShadow>
                <capsuleGeometry args={[0.055, 0.08, 4, 8]} />
                <meshStandardMaterial color="#3B82F6" roughness={0.5} />
              </mesh>
              <mesh position={[0, 0.25, 0]} castShadow>
                <sphereGeometry args={[0.06, 12, 12]} />
                <meshStandardMaterial color="#FDE68A" roughness={0.5} />
              </mesh>
              <mesh position={[0, 0.27, 0]}>
                <torusGeometry args={[0.062, 0.01, 6, 14, Math.PI]} />
                <meshStandardMaterial color="#1E293B" />
              </mesh>
            </group>
            {/* Hovering Helper Bot */}
            <group ref={prop1Ref} position={[0.32, 0.28, -0.02]}>
              <mesh castShadow>
                <boxGeometry args={[0.11, 0.1, 0.1]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.35} />
              </mesh>
              <mesh position={[0, 0.01, 0.052]}>
                <boxGeometry args={[0.075, 0.035, 0.01]} />
                <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.6} />
              </mesh>
            </group>
          </group>
        )}

        {/* ===================== C. AI RESEARCH LAB ===================== */}
        {location.id === "ai-research-lab" && (
          <group>
            <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.48, 0.52, 0.08, 24]} />
              <meshStandardMaterial color="#ECFDF5" roughness={0.65} flatShading />
            </mesh>
            {/* Layered Futuristic Pagoda-Observatory Tiers (video 00:05 aesthetic!) */}
            <mesh position={[-0.04, 0.2, -0.04]} castShadow>
              <cylinderGeometry args={[0.26, 0.3, 0.24, 8]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.4} flatShading />
            </mesh>
            <mesh position={[-0.04, 0.35, -0.04]} castShadow>
              <coneGeometry args={[0.34, 0.14, 8]} />
              <meshStandardMaterial color="#10B981" roughness={0.4} flatShading />
            </mesh>
            <mesh position={[-0.04, 0.45, -0.04]} castShadow>
              <cylinderGeometry args={[0.19, 0.22, 0.18, 8]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.4} flatShading />
            </mesh>
            <mesh position={[-0.04, 0.58, -0.04]} castShadow>
              <coneGeometry args={[0.26, 0.16, 8]} />
              <meshStandardMaterial color="#34D399" roughness={0.35} flatShading />
            </mesh>
            {/* Glowing Telemetry Cylinders */}
            {[-0.18, 0.12].map((xPos, idx) => (
              <mesh key={idx} position={[xPos, 0.21, 0.25]}>
                <cylinderGeometry args={[0.04, 0.04, 0.22, 10]} />
                <meshStandardMaterial color="#5EEAD4" emissive="#14B8A6" emissiveIntensity={0.5} />
              </mesh>
            ))}
            {/* Rotating Radar Dish */}
            <group ref={prop1Ref} position={[-0.04, 0.69, -0.04]}>
              <mesh position={[0, 0.08, 0]}>
                <cylinderGeometry args={[0.02, 0.025, 0.14, 8]} />
                <meshStandardMaterial color="#64748B" />
              </mesh>
              <mesh position={[0, 0.16, 0.03]} rotation={[-Math.PI / 3, 0, 0]}>
                <sphereGeometry args={[0.13, 12, 10, 0, Math.PI * 2, 0, Math.PI / 2.6]} />
                <meshStandardMaterial color="#F8FAFC" side={THREE.DoubleSide} roughness={0.3} />
              </mesh>
            </group>
            {/* Orbiting Data Satellite Ring */}
            <group ref={prop2Ref} position={[-0.04, 0.46, -0.04]}>
              <mesh rotation={[0.4, 0, 0]}>
                <torusGeometry args={[0.37, 0.015, 8, 32]} />
                <meshStandardMaterial color="#34D399" emissive="#10B981" emissiveIntensity={0.35} />
              </mesh>
            </group>
            {/* Cute Wheeled AI Robot */}
            <group ref={charRef} position={[0.26, 0, 0.22]}>
              <mesh position={[0, 0.14, 0]} castShadow>
                <cylinderGeometry args={[0.075, 0.085, 0.14, 12]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
              </mesh>
              <mesh position={[0, 0.22, 0]} castShadow>
                <sphereGeometry args={[0.075, 12, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
                <meshStandardMaterial color="#A7F3D0" roughness={0.3} />
              </mesh>
              <mesh position={[0, 0.16, 0.075]}>
                <boxGeometry args={[0.08, 0.035, 0.015]} />
                <meshStandardMaterial color="#0F172A" />
              </mesh>
              <mesh position={[0, 0.31, 0]}>
                <sphereGeometry args={[0.022, 8, 8]} />
                <meshStandardMaterial color="#34D399" emissive="#10B981" emissiveIntensity={0.7} />
              </mesh>
            </group>
          </group>
        )}

        {/* ===================== D. ABOUT ME (CURIOSITY COTTAGE & GATEWAY) ===================== */}
        {location.id === "about-me" && (
          <group>
            <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.47, 0.51, 0.08, 24]} />
              <meshStandardMaterial color="#FFF8EC" roughness={0.65} flatShading />
            </mesh>
            {/* Cozy Cream Cottage Walls */}
            <mesh position={[-0.07, 0.24, -0.06]} castShadow>
              <boxGeometry args={[0.4, 0.32, 0.34]} />
              <meshStandardMaterial color="#FFFDF5" roughness={0.65} />
            </mesh>
            {/* Warm Peach Pitched Roof */}
            <mesh position={[-0.07, 0.5, -0.06]} rotation={[0, Math.PI / 4, 0]} castShadow>
              <coneGeometry args={[0.35, 0.26, 4]} />
              <meshStandardMaterial color="#F2A48E" roughness={0.55} flatShading />
            </mesh>
            {/* Small Sandstone Archway Monument Beside Cottage (inspired by video arch!) */}
            <group position={[0.24, 0.08, -0.14]}>
              <mesh position={[-0.08, 0.14, 0]} castShadow>
                <boxGeometry args={[0.07, 0.28, 0.1]} />
                <meshStandardMaterial color="#DDD2BC" roughness={0.7} />
              </mesh>
              <mesh position={[0.08, 0.14, 0]} castShadow>
                <boxGeometry args={[0.07, 0.28, 0.1]} />
                <meshStandardMaterial color="#DDD2BC" roughness={0.7} />
              </mesh>
              <mesh position={[0, 0.29, 0]} castShadow>
                <boxGeometry args={[0.25, 0.09, 0.11]} />
                <meshStandardMaterial color="#D4C7AD" roughness={0.7} />
              </mesh>
            </group>
            {/* Terracotta Chimney */}
            <mesh position={[0.06, 0.53, 0.02]} castShadow>
              <boxGeometry args={[0.08, 0.16, 0.08]} />
              <meshStandardMaterial color="#E07A5F" roughness={0.75} />
            </mesh>
            {/* Smoke Puffs */}
            <group ref={prop1Ref} position={[0.06, 0.68, 0.02]}>
              <mesh>
                <dodecahedronGeometry args={[0.045, 1]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.95} />
              </mesh>
              <mesh position={[0.02, 0.07, 0]}>
                <dodecahedronGeometry args={[0.06, 1]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.95} />
              </mesh>
            </group>
            {/* Sunlit Windows & Door */}
            <mesh position={[-0.07, 0.18, 0.115]}>
              <boxGeometry args={[0.1, 0.16, 0.02]} />
              <meshStandardMaterial color="#C8805C" />
            </mesh>
            <mesh position={[-0.19, 0.26, 0.115]}>
              <boxGeometry args={[0.08, 0.08, 0.02]} />
              <meshStandardMaterial color="#FEF08A" emissive="#F59E0B" emissiveIntensity={0.4} />
            </mesh>
            {/* Cartoon Sonal Character */}
            <group ref={charRef} position={[0.16, 0, 0.22]}>
              <mesh position={[0, 0.14, 0]} castShadow>
                <capsuleGeometry args={[0.055, 0.08, 4, 8]} />
                <meshStandardMaterial color="#F59E0B" roughness={0.5} />
              </mesh>
              <mesh position={[0, 0.25, 0]} castShadow>
                <sphereGeometry args={[0.06, 12, 12]} />
                <meshStandardMaterial color="#FDE68A" roughness={0.5} />
              </mesh>
              <mesh position={[0, 0.38, 0]}>
                <octahedronGeometry args={[0.035, 0]} />
                <meshStandardMaterial color="#FCD34D" emissive="#F59E0B" emissiveIntensity={0.6} />
              </mesh>
            </group>
          </group>
        )}

        {/* ===================== E. CONTACT STATION ===================== */}
        {location.id === "contact-station" && (
          <group>
            <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.46, 0.5, 0.08, 24]} />
              <meshStandardMaterial color="#FFF1F2" roughness={0.6} flatShading />
            </mesh>
            <mesh position={[-0.06, 0.23, -0.02]} castShadow>
              <boxGeometry args={[0.42, 0.3, 0.34]} />
              <meshStandardMaterial color="#FFF5F6" roughness={0.6} />
            </mesh>
            <mesh position={[-0.06, 0.47, -0.02]} rotation={[0, Math.PI / 4, 0]} castShadow>
              <coneGeometry args={[0.33, 0.22, 4]} />
              <meshStandardMaterial color="#FDA4AF" roughness={0.5} flatShading />
            </mesh>
            {/* Signal Relay Mast */}
            <mesh position={[0.15, 0.44, 0.05]} castShadow>
              <cylinderGeometry args={[0.035, 0.05, 0.48, 12]} />
              <meshStandardMaterial color="#F43F5E" roughness={0.4} />
            </mesh>
            <group ref={prop1Ref} position={[0.15, 0.69, 0.05]}>
              <mesh>
                <sphereGeometry args={[0.045, 12, 12]} />
                <meshStandardMaterial color="#FFFFFF" emissive="#FB7185" emissiveIntensity={0.7} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.11, 0.012, 8, 24]} />
                <meshStandardMaterial color="#FDA4AF" emissive="#F43F5E" emissiveIntensity={0.4} />
              </mesh>
            </group>
            {/* Floating White Envelope Sculpture */}
            <group ref={prop2Ref} position={[-0.14, 0.64, 0.1]}>
              <mesh castShadow>
                <boxGeometry args={[0.16, 0.11, 0.03]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.35} />
              </mesh>
              <mesh position={[0, 0.01, 0.018]} rotation={[0, 0, Math.PI]}>
                <coneGeometry args={[0.075, 0.06, 3]} />
                <meshStandardMaterial color="#FB7185" roughness={0.4} />
              </mesh>
            </group>
            {/* Red Pillar Postbox */}
            <group position={[-0.24, 0.08, 0.23]}>
              <mesh position={[0, 0.07, 0]} castShadow>
                <cylinderGeometry args={[0.045, 0.045, 0.14, 12]} />
                <meshStandardMaterial color="#E11D48" roughness={0.45} />
              </mesh>
              <mesh position={[0, 0.14, 0]}>
                <sphereGeometry args={[0.045, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
                <meshStandardMaterial color="#BE123C" roughness={0.45} />
              </mesh>
            </group>
            {/* Messenger Robot */}
            <group ref={charRef} position={[0.2, 0, 0.25]}>
              <mesh position={[0, 0.13, 0]} castShadow>
                <boxGeometry args={[0.11, 0.12, 0.09]} />
                <meshStandardMaterial color="#FB7185" roughness={0.45} />
              </mesh>
              <mesh position={[0, 0.23, 0]} castShadow>
                <sphereGeometry args={[0.055, 10, 10]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
              </mesh>
            </group>
          </group>
        )}

        {/* Minimal Floating Hover Tooltip */}
        {isHovered && (
          <Html
            position={[0, 1.15, 0]}
            center
            distanceFactor={7.8}
            style={{ pointerEvents: "none" }}
          >
            <div className="px-3.5 py-2 rounded-2xl bg-white/95 backdrop-blur-md shadow-xl border border-white text-center min-w-[175px] max-w-[220px] select-none">
              <div className="flex items-center justify-center gap-1.5 mb-0.5">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: location.accentColor }}
                />
                <span className="font-display font-bold text-xs text-slate-900 whitespace-nowrap">
                  {location.name}
                </span>
              </div>
              <p className="font-sans text-[10px] text-slate-600 leading-snug">
                {location.characterNote}
              </p>
              <span
                className="inline-block mt-1 px-2 py-0.5 rounded-full font-mono text-[9px] font-semibold"
                style={{
                  backgroundColor: `${location.accentColor}1A`,
                  color: location.accentColor,
                }}
              >
                Click to explore
              </span>
            </div>
          </Html>
        )}
      </group>
    </group>
  );
};

export const GlobeLandmarks: React.FC<GlobeLandmarksProps> = ({
  activeLocationId,
  onSelectLocation,
  reducedMotion,
}) => {
  const [hoveredId, setHoveredId] = useState<LocationId | null>(null);

  return (
    <group>
      {PORTFOLIO_DATA.globeLocations.map((loc) => (
        <LandmarkWrapper
          key={loc.id}
          location={loc}
          isActive={activeLocationId === loc.id}
          isHovered={hoveredId === loc.id}
          reducedMotion={reducedMotion}
          onHover={setHoveredId}
          onSelect={onSelectLocation}
        />
      ))}
    </group>
  );
};
