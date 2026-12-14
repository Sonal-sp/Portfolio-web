"use client";

import React, { useMemo, useRef, useEffect } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { GLOBE_RADIUS, latLonToVector3, getSurfaceQuaternion } from "./globeMath";

interface ContinentCluster {
  lat: number;
  lon: number;
  radius: number;
  height: number;
  color: string;
  sandColor: string;
  rotY: number;
  sides: number;
}

interface TreePlacement {
  pos: THREE.Vector3;
  quat: THREE.Quaternion;
  scale: number;
  phase: number;
  color: THREE.Color;
  isPine: boolean;
}

interface GlobeTerrainProps {
  reducedMotion: boolean;
}

// Multi-lobe faceted organic landmass clusters matching the low-poly miniature planet style
const CONTINENT_PATCHES: ContinentCluster[] = [
  // Project City Continental Plateau + neighboring peninsulas
  { lat: 20, lon: 12, radius: 1.06, height: 0.2, color: "#8ED156", sandColor: "#EAE0B4", rotY: 0.4, sides: 7 },
  { lat: 30, lon: 25, radius: 0.72, height: 0.16, color: "#A3DC66", sandColor: "#E8DEAF", rotY: 1.1, sides: 6 },
  { lat: 14, lon: 27, radius: 0.58, height: 0.15, color: "#93D45B", sandColor: "#F2E6BE", rotY: 2.0, sides: 6 },

  // Developer Workspace Peninsula
  { lat: -6, lon: 76, radius: 0.96, height: 0.18, color: "#90D35A", sandColor: "#EAE0B4", rotY: 0.8, sides: 7 },
  { lat: 6, lon: 84, radius: 0.65, height: 0.16, color: "#EBB07B", sandColor: "#F5E9C2", rotY: 1.5, sides: 6 },

  // AI Research Lab Continent
  { lat: 28, lon: -115, radius: 0.98, height: 0.19, color: "#88CE58", sandColor: "#EAE0B4", rotY: 1.3, sides: 7 },
  { lat: 18, lon: -129, radius: 0.68, height: 0.15, color: "#A2DB68", sandColor: "#EFE5BA", rotY: 0.5, sides: 6 },

  // About Me Cozy Meadow Continent
  { lat: -18, lon: -42, radius: 0.98, height: 0.19, color: "#96D75C", sandColor: "#ECE2B6", rotY: 0.2, sides: 7 },
  { lat: -27, lon: -29, radius: 0.64, height: 0.15, color: "#EDB47E", sandColor: "#F5E9C2", rotY: 1.9, sides: 6 },

  // Contact Station Island
  { lat: -18, lon: 152, radius: 0.92, height: 0.18, color: "#8ED156", sandColor: "#EAE0B4", rotY: 0.9, sides: 7 },
  { lat: -9, lon: 138, radius: 0.62, height: 0.15, color: "#A6DF6B", sandColor: "#EFE5BA", rotY: 2.3, sides: 6 },

  // Scenic Mid-Channel Desert/Meadow Islets framing the bridges & sailing sea lane
  { lat: 2, lon: -16, radius: 0.64, height: 0.17, color: "#EEA772", sandColor: "#EFE4BC", rotY: 0.7, sides: 6 },
  { lat: 46, lon: 68, radius: 0.56, height: 0.16, color: "#9ED965", sandColor: "#EFE5BA", rotY: 1.2, sides: 6 },
  { lat: -48, lon: 20, radius: 0.66, height: 0.17, color: "#8ED156", sandColor: "#EAE0B4", rotY: 0.4, sides: 7 },
  { lat: -44, lon: -120, radius: 0.6, height: 0.16, color: "#B8DF73", sandColor: "#EFE5BA", rotY: 2.1, sides: 6 },
  { lat: 46, lon: -58, radius: 0.58, height: 0.16, color: "#96D75C", sandColor: "#ECE2B6", rotY: 0.9, sides: 6 },
];

const TREE_OFFSETS: { islandIdx: number; dLat: number; dLon: number; scale: number; color: string; isPine: boolean }[] = [
  // Around Project City
  { islandIdx: 0, dLat: 11, dLon: -13, scale: 0.88, color: "#5EC04A", isPine: true },
  { islandIdx: 0, dLat: -11, dLon: 13, scale: 0.94, color: "#76CD58", isPine: false },
  { islandIdx: 0, dLat: 10, dLon: 14, scale: 0.74, color: "#FBCFE8", isPine: false },
  { islandIdx: 0, dLat: -11, dLon: -12, scale: 0.82, color: "#65C452", isPine: true },
  { islandIdx: 1, dLat: 4, dLon: 5, scale: 0.78, color: "#80D65E", isPine: false },
  // Around Developer Workspace
  { islandIdx: 3, dLat: 10, dLon: -11, scale: 0.85, color: "#5EC04A", isPine: true },
  { islandIdx: 3, dLat: -10, dLon: 12, scale: 0.8, color: "#80D65E", isPine: false },
  { islandIdx: 4, dLat: 3, dLon: 4, scale: 0.72, color: "#FDE68A", isPine: false },
  // Around AI Research Lab
  { islandIdx: 5, dLat: 11, dLon: 11, scale: 0.84, color: "#5EC04A", isPine: true },
  { islandIdx: 5, dLat: -10, dLon: -12, scale: 0.9, color: "#76CD58", isPine: false },
  { islandIdx: 6, dLat: -3, dLon: -5, scale: 0.76, color: "#8AD96A", isPine: false },
  // Around About Me
  { islandIdx: 7, dLat: 10, dLon: 12, scale: 0.86, color: "#FBCFE8", isPine: false },
  { islandIdx: 7, dLat: -11, dLon: -11, scale: 0.92, color: "#65C452", isPine: false },
  { islandIdx: 7, dLat: -9, dLon: 13, scale: 0.76, color: "#5EC04A", isPine: true },
  { islandIdx: 8, dLat: 2, dLon: 5, scale: 0.72, color: "#FDE68A", isPine: false },
  // Around Contact Station
  { islandIdx: 9, dLat: 10, dLon: -11, scale: 0.82, color: "#FBCFE8", isPine: false },
  { islandIdx: 9, dLat: -11, dLon: 10, scale: 0.86, color: "#5EC04A", isPine: true },
  { islandIdx: 10, dLat: 3, dLon: -4, scale: 0.74, color: "#76CD58", isPine: false },
  // Scenic islets
  { islandIdx: 11, dLat: 4, dLon: -5, scale: 0.78, color: "#65C452", isPine: false },
  { islandIdx: 11, dLat: -4, dLon: 5, scale: 0.72, color: "#F9A8D4", isPine: false },
  { islandIdx: 12, dLat: 3, dLon: 5, scale: 0.78, color: "#5EC04A", isPine: true },
  { islandIdx: 13, dLat: 4, dLon: 5, scale: 0.84, color: "#65C452", isPine: true },
  { islandIdx: 13, dLat: -4, dLon: -5, scale: 0.76, color: "#76CD58", isPine: false },
  { islandIdx: 14, dLat: 3, dLon: 4, scale: 0.74, color: "#C4B5FD", isPine: false },
  { islandIdx: 15, dLat: 2, dLon: -4, scale: 0.78, color: "#5EC04A", isPine: true },
];

export const GlobeTerrain: React.FC<GlobeTerrainProps> = ({ reducedMotion }) => {
  const roundFoliageRef = useRef<THREE.InstancedMesh>(null);
  const pineFoliageRef = useRef<THREE.InstancedMesh>(null);
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const cloudsGroupRef = useRef<THREE.Group>(null);
  const birdsGroupRef = useRef<THREE.Group>(null);
  const planeRef = useRef<THREE.Group>(null);
  const propSpinRef = useRef<THREE.Mesh>(null);
  const busRef = useRef<THREE.Group>(null);
  const boatRef = useRef<THREE.Group>(null);
  const walker1Ref = useRef<THREE.Group>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Soft gradient sky dome shader matching the reference video (#79C2F0 zenith -> #CDEAFB mid -> #FAF1D6 warm horizon)
  const skyShader = useMemo(
    () => ({
      uniforms: {
        topColor: { value: new THREE.Color("#7EC4F2") },
        midColor: { value: new THREE.Color("#CDEBFB") },
        bottomColor: { value: new THREE.Color("#FAF1D8") },
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 bottomColor;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          vec3 col = mix(midColor, topColor, smoothstep(0.0, 0.75, h));
          col = mix(bottomColor, col, smoothstep(-0.55, 0.15, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    }),
    []
  );

  // Precompute landmass patches oriented along the sphere
  const continents = useMemo(() => {
    return CONTINENT_PATCHES.map((def) => {
      const pos = latLonToVector3(def.lat, def.lon, GLOBE_RADIUS - 0.05);
      const quat = getSurfaceQuaternion(pos);
      const yaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), def.rotY);
      quat.multiply(yaw);
      return { ...def, pos, quat };
    });
  }, []);

  // Precompute instanced trees
  const { allTrees, roundTrees, pineTrees } = useMemo(() => {
    const trees: TreePlacement[] = TREE_OFFSETS.map((item, idx) => {
      const base = CONTINENT_PATCHES[item.islandIdx];
      const lat = base.lat + item.dLat;
      const lon = base.lon + item.dLon;
      const pos = latLonToVector3(lat, lon, GLOBE_RADIUS + 0.04);
      const quat = getSurfaceQuaternion(pos);
      return {
        pos,
        quat,
        scale: item.scale,
        phase: idx * 0.7,
        color: new THREE.Color(item.color),
        isPine: item.isPine,
      };
    });
    return {
      allTrees: trees,
      roundTrees: trees.filter((t) => !t.isPine),
      pineTrees: trees.filter((t) => t.isPine),
    };
  }, []);

  useEffect(() => {
    if (trunkRef.current) {
      allTrees.forEach((t, i) => {
        dummy.position.copy(t.pos);
        dummy.quaternion.copy(t.quat);
        dummy.translateY(0.11 * t.scale);
        dummy.scale.setScalar(t.scale);
        dummy.updateMatrix();
        trunkRef.current!.setMatrixAt(i, dummy.matrix);
      });
      trunkRef.current.instanceMatrix.needsUpdate = true;
    }

    if (roundFoliageRef.current) {
      roundTrees.forEach((t, i) => {
        dummy.position.copy(t.pos);
        dummy.quaternion.copy(t.quat);
        dummy.translateY(0.28 * t.scale);
        dummy.scale.setScalar(t.scale);
        dummy.updateMatrix();
        roundFoliageRef.current!.setMatrixAt(i, dummy.matrix);
        roundFoliageRef.current!.setColorAt(i, t.color);
      });
      roundFoliageRef.current.instanceMatrix.needsUpdate = true;
      if (roundFoliageRef.current.instanceColor) {
        roundFoliageRef.current.instanceColor.needsUpdate = true;
      }
    }

    if (pineFoliageRef.current) {
      pineTrees.forEach((t, i) => {
        dummy.position.copy(t.pos);
        dummy.quaternion.copy(t.quat);
        dummy.translateY(0.32 * t.scale);
        dummy.scale.setScalar(t.scale);
        dummy.updateMatrix();
        pineFoliageRef.current!.setMatrixAt(i, dummy.matrix);
        pineFoliageRef.current!.setColorAt(i, t.color);
      });
      pineFoliageRef.current.instanceMatrix.needsUpdate = true;
      if (pineFoliageRef.current.instanceColor) {
        pineFoliageRef.current.instanceColor.needsUpdate = true;
      }
    }
  }, [allTrees, roundTrees, pineTrees, dummy]);

  // Precompute bridges connecting hubs — including a coral-red suspension bridge like the reference photo!
  const bridges = useMemo(() => {
    const pairs: { from: [number, number]; to: [number, number]; color: string; isSuspension: boolean }[] = [
      // Coral-Red Suspension Bridge between Project City and central strait islet
      { from: [12, 0], to: [6, -12], color: "#E86A4A", isSuspension: true },
      // Soft cream-lavender arched bridge between central islet and About Me
      { from: [-2, -21], to: [-11, -34], color: "#EDE6FA", isSuspension: false },
      // Sandstone path-bridge between Project City and Developer Workspace
      { from: [2, 62], to: [12, 32], color: "#F5DEC2", isSuspension: false },
    ];

    return pairs.map((pair) => {
      const vStart = latLonToVector3(pair.from[0], pair.from[1], GLOBE_RADIUS + 0.04).normalize();
      const vEnd = latLonToVector3(pair.to[0], pair.to[1], GLOBE_RADIUS + 0.04).normalize();
      const segments: { pos: THREE.Vector3; quat: THREE.Quaternion; idx: number }[] = [];
      const steps = 14;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const dir = new THREE.Vector3().copy(vStart).lerp(vEnd, t).normalize();
        const tNext = Math.min(1, (i + 0.5) / steps);
        const dirNext = new THREE.Vector3().copy(vStart).lerp(vEnd, tNext).normalize();
        const arch = Math.sin(t * Math.PI) * (pair.isSuspension ? 0.24 : 0.18);
        const pos = dir.clone().multiplyScalar(GLOBE_RADIUS + 0.04 + arch);

        const upVec = dir.clone();
        const tangent = dirNext.clone().sub(dir);
        if (tangent.lengthSq() < 1e-6) {
          tangent.copy(vEnd).sub(vStart);
        }
        tangent.projectOnPlane(upVec).normalize();
        const rightVec = new THREE.Vector3().crossVectors(upVec, tangent).normalize();
        const rotMat = new THREE.Matrix4().makeBasis(rightVec, upVec, tangent);
        const quat = new THREE.Quaternion().setFromRotationMatrix(rotMat);
        segments.push({ pos, quat, idx: i });
      }
      return { segments, color: pair.color, isSuspension: pair.isSuspension };
    });
  }, []);

  // Orbiting fluffy cartoon clouds matching the image/video
  const cloudOrbitDefs = useMemo(
    () => [
      { radius: 4.15, yBias: 0.45, speed: 0.055, angle: 0.3, scale: 0.9 },
      { radius: 4.3, yBias: 1.55, speed: 0.042, angle: 1.4, scale: 0.82 },
      { radius: 4.1, yBias: -0.95, speed: 0.052, angle: 2.5, scale: 0.96 },
      { radius: 4.38, yBias: 0.9, speed: 0.036, angle: 3.8, scale: 0.86 },
      { radius: 4.15, yBias: -1.45, speed: 0.048, angle: 4.9, scale: 0.78 },
      { radius: 4.28, yBias: 1.9, speed: 0.04, angle: 5.7, scale: 0.88 },
    ],
    []
  );

  // Reusable scratch objects to keep 0 heap allocations inside useFrame
  const tempPos = useMemo(() => new THREE.Vector3(), []);
  const tempNext = useMemo(() => new THREE.Vector3(), []);
  const tempUp = useMemo(() => new THREE.Vector3(), []);
  const tempFwd = useMemo(() => new THREE.Vector3(), []);
  const tempRight = useMemo(() => new THREE.Vector3(), []);
  const tempMat = useMemo(() => new THREE.Matrix4(), []);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();

    // 1. Subtle wind sway on instanced foliage
    if (roundFoliageRef.current) {
      for (let i = 0; i < roundTrees.length; i++) {
        const tree = roundTrees[i];
        dummy.position.copy(tree.pos);
        dummy.quaternion.copy(tree.quat);
        dummy.translateY(0.28 * tree.scale);
        dummy.rotateZ(Math.sin(t * 1.6 + tree.phase) * 0.04);
        dummy.scale.setScalar(tree.scale);
        dummy.updateMatrix();
        roundFoliageRef.current.setMatrixAt(i, dummy.matrix);
      }
      roundFoliageRef.current.instanceMatrix.needsUpdate = true;
    }

    if (pineFoliageRef.current) {
      for (let i = 0; i < pineTrees.length; i++) {
        const tree = pineTrees[i];
        dummy.position.copy(tree.pos);
        dummy.quaternion.copy(tree.quat);
        dummy.translateY(0.32 * tree.scale);
        dummy.rotateZ(Math.sin(t * 1.4 + tree.phase) * 0.032);
        dummy.scale.setScalar(tree.scale);
        dummy.updateMatrix();
        pineFoliageRef.current.setMatrixAt(i, dummy.matrix);
      }
      pineFoliageRef.current.instanceMatrix.needsUpdate = true;
    }

    // 2. Orbiting clouds
    if (cloudsGroupRef.current) {
      cloudsGroupRef.current.children.forEach((cloud, idx) => {
        const def = cloudOrbitDefs[idx];
        if (!def) return;
        const a = def.angle + t * def.speed;
        cloud.position.set(
          Math.cos(a) * def.radius,
          def.yBias + Math.sin(t * 0.6 + idx) * 0.12,
          Math.sin(a) * def.radius
        );
        cloud.lookAt(0, 0, 0);
      });
    }

    // 3. Animated miniature airplane banking gracefully around high sky orbit (matching video 00:09 + photo!)
    if (planeRef.current) {
      const pAngle = t * 0.34;
      const pR = 4.48;
      const pNextAngle = pAngle + 0.05;

      tempPos.set(
        Math.cos(pAngle) * pR,
        Math.sin(pAngle * 1.2) * 1.65 + 0.4,
        Math.sin(pAngle) * pR
      );
      tempNext.set(
        Math.cos(pNextAngle) * pR,
        Math.sin(pNextAngle * 1.2) * 1.65 + 0.4,
        Math.sin(pNextAngle) * pR
      );

      planeRef.current.position.copy(tempPos);
      tempUp.copy(tempPos).normalize();
      tempFwd.copy(tempNext).sub(tempPos).normalize();
      tempRight.crossVectors(tempUp, tempFwd).normalize();
      tempUp.crossVectors(tempFwd, tempRight).normalize();
      tempMat.makeBasis(tempRight, tempUp, tempFwd);
      planeRef.current.quaternion.setFromRotationMatrix(tempMat);
      planeRef.current.rotateZ(-0.22); // Gentle bank tilt
    }
    if (propSpinRef.current) {
      propSpinRef.current.rotation.z = t * 28;
    }

    // 4. Cute Red Shuttle Bus driving along low-latitude world beltway (matching video 00:06!)
    if (busRef.current) {
      const busLon = ((t * 16) % 360) - 180;
      const nextLon = (((t + 0.08) * 16) % 360) - 180;
      const busLat = Math.sin(t * 0.4) * 5 + 4;
      const nextLat = Math.sin((t + 0.08) * 0.4) * 5 + 4;

      const p1 = latLonToVector3(busLat, busLon, GLOBE_RADIUS + 0.05);
      const p2 = latLonToVector3(nextLat, nextLon, GLOBE_RADIUS + 0.05);
      busRef.current.position.copy(p1);
      tempUp.copy(p1).normalize();
      tempFwd.copy(p2).sub(p1).projectOnPlane(tempUp).normalize();
      tempRight.crossVectors(tempUp, tempFwd).normalize();
      tempMat.makeBasis(tempRight, tempUp, tempFwd);
      busRef.current.quaternion.setFromRotationMatrix(tempMat);
    }

    // 5. Cute Sailing Boat cruising across ocean strait (matching video 00:08 + center photo!)
    if (boatRef.current) {
      const boatLon = ((-(t * 9) + 30) % 360);
      const boatLat = -4 + Math.sin(t * 0.7) * 8;
      const nextBoatLon = ((-(t + 0.1) * 9 + 30) % 360);
      const nextBoatLat = -4 + Math.sin((t + 0.1) * 0.7) * 8;

      const b1 = latLonToVector3(boatLat, boatLon, GLOBE_RADIUS + 0.02);
      const b2 = latLonToVector3(nextBoatLat, nextBoatLon, GLOBE_RADIUS + 0.02);
      boatRef.current.position.copy(b1);
      tempUp.copy(b1).normalize();
      tempFwd.copy(b2).sub(b1).projectOnPlane(tempUp).normalize();
      tempRight.crossVectors(tempUp, tempFwd).normalize();
      tempMat.makeBasis(tempRight, tempUp, tempFwd);
      boatRef.current.quaternion.setFromRotationMatrix(tempMat);
    }

    // 6. Animated Pastel Birds
    if (birdsGroupRef.current) {
      birdsGroupRef.current.children.forEach((bird, idx) => {
        const angle = idx * 1.55 + t * (0.28 + idx * 0.04);
        const r = GLOBE_RADIUS + 0.9 + (idx % 2) * 0.25;
        const latOsc = Math.sin(angle * 0.7 + idx) * 1.4;
        bird.position.set(Math.cos(angle) * r, latOsc, Math.sin(angle) * r);
        bird.rotation.y = -angle;
        const flap = Math.sin(t * 11 + idx * 2) * 0.45;
        if (bird.children[0]) bird.children[0].rotation.z = 0.4 + flap;
        if (bird.children[1]) bird.children[1].rotation.z = -0.4 - flap;
      });
    }

    // 7. Tiny wandering globe explorer
    if (walker1Ref.current) {
      const lon = ((t * 8 + 90) % 360) - 180;
      const lat = Math.sin(t * 0.5) * 6 - 10;
      const pos = latLonToVector3(
        lat,
        lon,
        GLOBE_RADIUS + 0.03 + Math.abs(Math.sin(t * 7)) * 0.025
      );
      walker1Ref.current.position.copy(pos);
      walker1Ref.current.quaternion.copy(getSurfaceQuaternion(pos));
    }
  });

  return (
    <group>
      {/* Gradient Sky Dome (Blue Sky to Warm Cream Horizon like the reference video!) */}
      <mesh scale={40}>
        <sphereGeometry args={[1, 24, 16]} />
        <shaderMaterial
          side={THREE.BackSide}
          depthWrite={false}
          uniforms={skyShader.uniforms}
          vertexShader={skyShader.vertexShader}
          fragmentShader={skyShader.fragmentShader}
        />
      </mesh>

      {/* 1. Faceted Low-Poly Pastel Ocean Sphere */}
      <mesh receiveShadow>
        <icosahedronGeometry args={[GLOBE_RADIUS, 4]} />
        <meshStandardMaterial
          color="#6EBCEE"
          roughness={0.62}
          metalness={0.04}
          flatShading
        />
      </mesh>

      {/* Subtle Soft Rim Halo */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS + 0.22, 32, 24]} />
        <meshBasicMaterial
          color="#FFFFFF"
          transparent
          opacity={0.14}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Subtle Equator Sea Lane */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[GLOBE_RADIUS + 0.01, 0.015, 8, 72]} />
        <meshBasicMaterial color="#D8EEFE" transparent opacity={0.4} />
      </mesh>

      {/* 2. Faceted Low-Poly Organic Continents & Raised Plateaus */}
      {continents.map((c, idx) => (
        <group key={idx} position={c.pos} quaternion={c.quat}>
          {/* Cream / Golden Beach Base */}
          <mesh position={[0, -0.02, 0]} receiveShadow>
            <cylinderGeometry args={[c.radius + 0.1, c.radius + 0.15, c.height, c.sides]} />
            <meshStandardMaterial color={c.sandColor} roughness={0.85} flatShading />
          </mesh>
          {/* Meadow Green / Terracotta Plateau */}
          <mesh position={[0, 0.04, 0]} receiveShadow>
            <cylinderGeometry args={[c.radius, c.radius + 0.05, c.height, c.sides]} />
            <meshStandardMaterial color={c.color} roughness={0.8} flatShading />
          </mesh>
        </group>
      ))}

      {/* 3. Arched Bridges (Including Coral-Red Suspension Bridge!) */}
      {bridges.map((bridge, bIdx) => (
        <group key={bIdx}>
          {bridge.segments.map((seg) => (
            <group key={seg.idx} position={seg.pos} quaternion={seg.quat}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.17, 0.04, 0.19]} />
                <meshStandardMaterial color={bridge.color} roughness={0.55} />
              </mesh>
              {/* Side Bridge Rails */}
              <mesh position={[-0.075, 0.036, 0]}>
                <boxGeometry args={[0.02, 0.04, 0.19]} />
                <meshStandardMaterial color={bridge.isSuspension ? "#D94E34" : "#FFFFFF"} roughness={0.5} />
              </mesh>
              <mesh position={[0.075, 0.036, 0]}>
                <boxGeometry args={[0.02, 0.04, 0.19]} />
                <meshStandardMaterial color={bridge.isSuspension ? "#D94E34" : "#FFFFFF"} roughness={0.5} />
              </mesh>
              {/* Suspension Towers at quarters */}
              {bridge.isSuspension && (seg.idx === 4 || seg.idx === 10) && (
                <>
                  <mesh position={[-0.08, 0.14, 0]} castShadow>
                    <boxGeometry args={[0.035, 0.24, 0.04]} />
                    <meshStandardMaterial color="#D94E34" roughness={0.45} />
                  </mesh>
                  <mesh position={[0.08, 0.14, 0]} castShadow>
                    <boxGeometry args={[0.035, 0.24, 0.04]} />
                    <meshStandardMaterial color="#D94E34" roughness={0.45} />
                  </mesh>
                  <mesh position={[0, 0.24, 0]}>
                    <boxGeometry args={[0.18, 0.03, 0.035]} />
                    <meshStandardMaterial color="#D94E34" roughness={0.45} />
                  </mesh>
                </>
              )}
            </group>
          ))}
        </group>
      ))}

      {/* 4. Instanced Low-Poly Trees (3 Draw Calls Total) */}
      <instancedMesh ref={trunkRef} args={[undefined, undefined, allTrees.length]} castShadow>
        <cylinderGeometry args={[0.025, 0.04, 0.22, 6]} />
        <meshStandardMaterial color="#9E6B4B" roughness={0.85} />
      </instancedMesh>

      <instancedMesh ref={roundFoliageRef} args={[undefined, undefined, roundTrees.length]} castShadow>
        <dodecahedronGeometry args={[0.16, 1]} />
        <meshStandardMaterial roughness={0.72} flatShading />
      </instancedMesh>

      <instancedMesh ref={pineFoliageRef} args={[undefined, undefined, pineTrees.length]} castShadow>
        <coneGeometry args={[0.15, 0.34, 7]} />
        <meshStandardMaterial roughness={0.72} flatShading />
      </instancedMesh>

      {/* 5. Orbiting Miniature Propeller Airplane (video 00:09 & top-right of photo!) */}
      <group ref={planeRef}>
        {/* Fuselage */}
        <mesh castShadow>
          <capsuleGeometry args={[0.055, 0.26, 4, 10]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.35} />
        </mesh>
        {/* Nose cone */}
        <mesh position={[0, 0, 0.19]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.045, 0.08, 10]} />
          <meshStandardMaterial color="#3B82F6" roughness={0.35} />
        </mesh>
        {/* Spinning Propeller */}
        <mesh ref={propSpinRef} position={[0, 0, 0.235]}>
          <boxGeometry args={[0.2, 0.018, 0.01]} />
          <meshStandardMaterial color="#1E293B" />
        </mesh>
        {/* Main Wings */}
        <mesh position={[0, 0.01, 0.02]} castShadow>
          <boxGeometry args={[0.52, 0.018, 0.11]} />
          <meshStandardMaterial color="#F8FAFC" roughness={0.4} />
        </mesh>
        {/* Blue Wing Stripes */}
        <mesh position={[0, 0.02, 0.02]}>
          <boxGeometry args={[0.48, 0.006, 0.03]} />
          <meshStandardMaterial color="#3B82F6" />
        </mesh>
        {/* Tail Stabilizers */}
        <mesh position={[0, 0.06, -0.15]}>
          <boxGeometry args={[0.02, 0.12, 0.08]} />
          <meshStandardMaterial color="#3B82F6" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.01, -0.15]}>
          <boxGeometry args={[0.18, 0.015, 0.07]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
        </mesh>
        {/* Tiny Exhaust Trail Cloud Puffs */}
        <mesh position={[0, 0, -0.35]}>
          <dodecahedronGeometry args={[0.04, 1]} />
          <meshStandardMaterial color="#FFFFFF" transparent opacity={0.75} />
        </mesh>
        <mesh position={[0, 0.01, -0.48]}>
          <dodecahedronGeometry args={[0.055, 1]} />
          <meshStandardMaterial color="#FFFFFF" transparent opacity={0.55} />
        </mesh>
      </group>

      {/* 6. Cute Red Shuttle Bus Driving Along World Path (video 00:06!) */}
      <group ref={busRef}>
        <mesh position={[0, 0.07, 0]} castShadow>
          <boxGeometry args={[0.12, 0.1, 0.22]} />
          <meshStandardMaterial color="#EF4444" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.13, 0]}>
          <boxGeometry args={[0.115, 0.03, 0.2]} />
          <meshStandardMaterial color="#FFFDF8" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.09, 0]}>
          <boxGeometry args={[0.125, 0.04, 0.16]} />
          <meshStandardMaterial color="#DBEAFE" roughness={0.2} />
        </mesh>
      </group>

      {/* 7. Cute Sailing Boat Gliding on Ocean (video 00:08 + photo!) */}
      <group ref={boatRef}>
        <mesh position={[0, 0.03, 0]} castShadow>
          <boxGeometry args={[0.1, 0.05, 0.22]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.06, 0]}>
          <boxGeometry args={[0.08, 0.035, 0.13]} />
          <meshStandardMaterial color="#38BDF8" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.11, 0]}>
          <coneGeometry args={[0.07, 0.12, 3]} />
          <meshStandardMaterial color="#FFFDF8" roughness={0.5} />
        </mesh>
      </group>

      {/* 8. Orbiting Fluffy Clouds */}
      <group ref={cloudsGroupRef}>
        {cloudOrbitDefs.map((def, idx) => (
          <group key={idx} scale={def.scale}>
            <mesh>
              <dodecahedronGeometry args={[0.27, 1]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.95} flatShading />
            </mesh>
            <mesh position={[-0.21, -0.04, 0.04]}>
              <dodecahedronGeometry args={[0.19, 1]} />
              <meshStandardMaterial color="#FFFDF8" roughness={0.95} flatShading />
            </mesh>
            <mesh position={[0.22, -0.05, -0.02]}>
              <dodecahedronGeometry args={[0.2, 1]} />
              <meshStandardMaterial color="#FFFDF8" roughness={0.95} flatShading />
            </mesh>
          </group>
        ))}
      </group>

      {/* 9. Animated Pastel Birds */}
      <group ref={birdsGroupRef}>
        {[0, 1, 2, 3].map((i) => (
          <group key={i} scale={0.75}>
            <mesh position={[0.06, 0, 0]} rotation={[0, 0, 0.4]}>
              <boxGeometry args={[0.12, 0.015, 0.05]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.5} />
            </mesh>
            <mesh position={[-0.06, 0, 0]} rotation={[0, 0, -0.4]}>
              <boxGeometry args={[0.12, 0.015, 0.05]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.5} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 10. Wandering Mini Explorer */}
      <group ref={walker1Ref}>
        <mesh position={[0, 0.08, 0]} castShadow>
          <capsuleGeometry args={[0.05, 0.07, 4, 8]} />
          <meshStandardMaterial color="#A78BFA" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.18, 0]} castShadow>
          <sphereGeometry args={[0.055, 10, 10]} />
          <meshStandardMaterial color="#FDE68A" roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
};
