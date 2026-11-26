"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { PORTFOLIO_DATA, CityBuilding } from "@/data/portfolioData";
import { Compass, ZoomIn, ZoomOut, RotateCcw, Eye, Sparkles } from "lucide-react";

interface CityCanvasProps {
  activeBuildingId: string | null;
  onSelectBuilding: (buildingId: string) => void;
  viewMode: "orbit" | "street" | "building";
  onViewModeChange: (mode: "orbit" | "street" | "building") => void;
}

export const CityCanvas: React.FC<CityCanvasProps> = ({
  activeBuildingId,
  onSelectBuilding,
  viewMode,
  onViewModeChange,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredBuilding, setHoveredBuilding] = useState<CityBuilding | null>(null);
  const [hoverPos, setHoverPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [sceneReady, setSceneReady] = useState<boolean>(false);

  // References for animation loop and interaction
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const interactiveMeshesRef = useRef<THREE.Group[]>([]);
  const targetCamPosRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 11, 20));
  const targetLookAtRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 1, 0));
  const activeBuildingRef = useRef<string | null>(activeBuildingId);
  const viewModeRef = useRef<"orbit" | "street" | "building">(viewMode);

  const isDraggingRef = useRef<boolean>(false);

  // Keep refs in sync with props
  useEffect(() => {
    activeBuildingRef.current = activeBuildingId;
  }, [activeBuildingId]);

  useEffect(() => {
    viewModeRef.current = viewMode;
  }, [viewMode]);

  // Handle camera position targets based on viewMode and activeBuilding
  useEffect(() => {
    if (activeBuildingId) {
      const b = PORTFOLIO_DATA.cityBuildings.find((item) => item.id === activeBuildingId);
      if (b) {
        const [bx, , bz] = b.position;
        // Focus angled close-up view on this building
        targetLookAtRef.current.set(bx, 1.2, bz);
        if (activeBuildingId === "museum-of-curiosity") {
          targetCamPosRef.current.set(bx, 3.2, bz + 4.8);
        } else if (activeBuildingId === "curiosity-house") {
          targetCamPosRef.current.set(bx + 0.5, 3.0, bz + 3.8);
        } else if (activeBuildingId === "editorial-studio") {
          targetCamPosRef.current.set(bx - 0.5, 3.0, bz + 3.8);
        } else if (activeBuildingId === "discovery-lab") {
          targetCamPosRef.current.set(bx + 0.5, 3.6, bz + 4.0);
        } else {
          targetCamPosRef.current.set(bx - 0.5, 3.6, bz + 4.0);
        }
        setIsTransitioning(true);
        return;
      }
    }

    if (viewMode === "street") {
      targetCamPosRef.current.set(0, 4.2, 9.5);
      targetLookAtRef.current.set(0, 1.2, 0);
      setIsTransitioning(true);
    } else if (viewMode === "orbit") {
      targetCamPosRef.current.set(0, 11, 20);
      targetLookAtRef.current.set(0, 1, 0);
      setIsTransitioning(true);
    }
  }, [viewMode, activeBuildingId]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene Setup with Atmospheric Pastel Sky
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color("#DCEEFF");
    scene.fog = new THREE.FogExp2("#DCEEFF", 0.018);

    // 2. Camera Setup
    const width = container.clientWidth;
    const height = container.clientHeight;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 200);
    camera.position.set(0, 11, 20);
    cameraRef.current = camera;

    // 3. Renderer with Soft Shadows & Antialiasing
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. Orbit Controls with Smooth Damping
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4;
    controls.maxDistance = 35;
    controls.maxPolarAngle = Math.PI / 2 + 0.15; // Don't allow flipping under the planet
    controls.target.set(0, 1, 0);
    controlsRef.current = controls;

    // 5. Lighting: Warm Sunlight + Sky Ambient
    const ambientLight = new THREE.AmbientLight("#FFFFFF", 1.2);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight("#E3F2FD", "#FFF3E0", 0.9);
    hemiLight.position.set(0, 50, 0);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight("#FFF8E7", 1.8);
    sunLight.position.set(16, 26, 14);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 60;
    const shadowD = 12;
    sunLight.shadow.camera.left = -shadowD;
    sunLight.shadow.camera.right = shadowD;
    sunLight.shadow.camera.top = shadowD;
    sunLight.shadow.camera.bottom = -shadowD;
    sunLight.shadow.bias = -0.0004;
    scene.add(sunLight);

    // Warm soft fill light from opposite angle
    const fillLight = new THREE.DirectionalLight("#DDE8FF", 0.6);
    fillLight.position.set(-15, 10, -10);
    scene.add(fillLight);

    // 6. Stylized Miniature Globe & City Base
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // The Globe Sphere (Pastel Blue Ocean)
    const globeRadius = 8.5;
    const globeCenterY = -7.3;
    const globeGeo = new THREE.SphereGeometry(globeRadius, 64, 48);
    const globeMat = new THREE.MeshStandardMaterial({
      color: "#8AC8F8",
      roughness: 0.65,
      metalness: 0.05,
      flatShading: false,
    });
    const globeMesh = new THREE.Mesh(globeGeo, globeMat);
    globeMesh.position.set(0, globeCenterY, 0);
    globeMesh.receiveShadow = true;
    worldGroup.add(globeMesh);

    // Stylized Continents on the Globe
    const continentsMat = new THREE.MeshStandardMaterial({
      color: "#A2E4B8",
      roughness: 0.8,
      metalness: 0.0,
      flatShading: true,
    });
    const beachMat = new THREE.MeshStandardMaterial({
      color: "#FDE6BA",
      roughness: 0.9,
    });

    const continentPositions = [
      { lat: 0.2, lon: 1.5, scale: [3.2, 1.2, 2.8] },
      { lat: -0.4, lon: 2.8, scale: [4.0, 1.4, 3.2] },
      { lat: -0.3, lon: -1.2, scale: [3.6, 1.3, 3.0] },
      { lat: 0.1, lon: -2.6, scale: [3.0, 1.1, 2.5] },
    ];

    continentPositions.forEach((cp) => {
      const cMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(1.8, 1), continentsMat);
      const theta = cp.lat;
      const phi = cp.lon;
      const r = globeRadius * 0.98;
      cMesh.position.set(
        r * Math.cos(theta) * Math.sin(phi),
        globeCenterY + r * Math.sin(theta),
        r * Math.cos(theta) * Math.cos(phi)
      );
      cMesh.scale.set(cp.scale[0] * 0.7, cp.scale[1] * 0.7, cp.scale[2] * 0.7);
      cMesh.rotation.set(Math.random(), Math.random(), Math.random());
      cMesh.receiveShadow = true;
      worldGroup.add(cMesh);
    });

    // The City Island Surface (Upper Hemisphere Plateau)
    const islandRadius = 5.2;
    const islandGeo = new THREE.CylinderGeometry(islandRadius, islandRadius + 0.4, 0.4, 48);
    const islandMat = new THREE.MeshStandardMaterial({
      color: "#E2F5E8", // Pastel mint lawn
      roughness: 0.85,
      metalness: 0.02,
    });
    const islandMesh = new THREE.Mesh(islandGeo, islandMat);
    islandMesh.position.set(0, 1.2, 0);
    islandMesh.receiveShadow = true;
    worldGroup.add(islandMesh);

    // Island Rim Border (Cream sandstone ring)
    const rimGeo = new THREE.TorusGeometry(islandRadius + 0.1, 0.2, 16, 64);
    const rimMat = new THREE.MeshStandardMaterial({ color: "#FFF8EC", roughness: 0.7 });
    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    rimMesh.rotation.x = Math.PI / 2;
    rimMesh.position.set(0, 1.35, 0);
    worldGroup.add(rimMesh);

    // 7. Roads & Plaza Network
    const roadMat = new THREE.MeshStandardMaterial({ color: "#E2E8F0", roughness: 0.65 });
    const plazaMat = new THREE.MeshStandardMaterial({ color: "#FFFDF8", roughness: 0.5 });
    const crosswalkMat = new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.4 });

    // Central circular plaza in front of Museum
    const centralPlazaGeo = new THREE.CylinderGeometry(1.8, 1.8, 0.03, 32);
    const centralPlaza = new THREE.Mesh(centralPlazaGeo, plazaMat);
    centralPlaza.position.set(0, 1.41, 0);
    centralPlaza.receiveShadow = true;
    worldGroup.add(centralPlaza);

    // Cobblestone outer loop road
    const outerRoadGeo = new THREE.RingGeometry(2.1, 3.2, 48);
    const outerRoad = new THREE.Mesh(outerRoadGeo, roadMat);
    outerRoad.rotation.x = -Math.PI / 2;
    outerRoad.position.set(0, 1.415, 0);
    outerRoad.receiveShadow = true;
    worldGroup.add(outerRoad);

    // Crosswalk zebra stripes on the loop road
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      const stripeGroup = new THREE.Group();
      for (let s = -1; s <= 1; s++) {
        const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.8), crosswalkMat);
        stripe.position.set(s * 0.25, 0, 0);
        stripe.rotation.x = -Math.PI / 2;
        stripeGroup.add(stripe);
      }
      stripeGroup.position.set(Math.cos(angle) * 2.65, 1.425, Math.sin(angle) * 2.65);
      stripeGroup.rotation.y = -angle;
      worldGroup.add(stripeGroup);
    }

    // Connecting paths to outer buildings
    const pathPositions = [
      { pos: [-2.4, 1.42, 1.6], rot: 0.5, len: 1.8 },
      { pos: [2.4, 1.42, 1.5], rot: -0.5, len: 1.8 },
      { pos: [-2.5, 1.42, -1.8], rot: -0.6, len: 1.8 },
      { pos: [2.5, 1.42, -1.8], rot: 0.6, len: 1.8 },
    ];
    pathPositions.forEach((p) => {
      const pathMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.8, p.len), roadMat);
      pathMesh.rotation.x = -Math.PI / 2;
      pathMesh.rotation.z = p.rot;
      pathMesh.position.set(p.pos[0], p.pos[1], p.pos[2]);
      pathMesh.receiveShadow = true;
      worldGroup.add(pathMesh);
    });

    // Central Fountain in front of Museum
    const fountainGroup = new THREE.Group();
    fountainGroup.position.set(0, 1.42, 1.1);
    const poolRim = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.7, 0.15, 24), rimMat);
    poolRim.castShadow = true;
    fountainGroup.add(poolRim);
    const water = new THREE.Mesh(
      new THREE.CylinderGeometry(0.58, 0.58, 0.12, 24),
      new THREE.MeshStandardMaterial({ color: "#93C5FD", roughness: 0.1, metalness: 0.2 })
    );
    water.position.y = 0.03;
    fountainGroup.add(water);
    const jet = new THREE.Mesh(
      new THREE.ConeGeometry(0.12, 0.35, 12),
      new THREE.MeshStandardMaterial({ color: "#E0F2FE", roughness: 0.2 })
    );
    jet.position.y = 0.22;
    fountainGroup.add(jet);
    worldGroup.add(fountainGroup);

    // 8. Construct the 5 Architectural Buildings
    const interactiveGroups: THREE.Group[] = [];

    // Helper to register building groups
    const registerBuilding = (group: THREE.Group, buildingId: string, name: string) => {
      group.userData = { buildingId, name, isBuilding: true };
      group.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.userData = { buildingId, name, isBuilding: true };
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
      worldGroup.add(group);
      interactiveGroups.push(group);
    };

    // -------------------------------------------------------------
    // BUILDING 1: THE CURIOSITY HOUSE (About Me)
    // -------------------------------------------------------------
    const houseGroup = new THREE.Group();
    houseGroup.position.set(-3.2, 1.42, 2.2);

    // Foundation
    const houseBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 1.3, 1.8),
      new THREE.MeshStandardMaterial({ color: "#FFF8EC", roughness: 0.7 })
    );
    houseBase.position.y = 0.65;
    houseGroup.add(houseBase);

    // Peach Gable Roof
    const roofLength = 2.2;
    const roofWidth = 2.0;
    const roofHeight = 0.8;
    const roofShape = new THREE.Shape();
    roofShape.moveTo(-roofWidth / 2, 0);
    roofShape.lineTo(0, roofHeight);
    roofShape.lineTo(roofWidth / 2, 0);
    roofShape.closePath();

    const extrudeSettings = { depth: roofLength, bevelEnabled: false };
    const roofGeo = new THREE.ExtrudeGeometry(roofShape, extrudeSettings);
    const roofMat = new THREE.MeshStandardMaterial({ color: "#F6D8C8", roughness: 0.6 });
    const roofMesh = new THREE.Mesh(roofGeo, roofMat);
    roofMesh.rotation.y = Math.PI / 2;
    roofMesh.position.set(roofLength / 2, 1.3, -roofWidth / 2 + 0.1);
    houseGroup.add(roofMesh);

    // Chimney with tiny smoke puff
    const chimney = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 0.8, 0.35),
      new THREE.MeshStandardMaterial({ color: "#E07A5F", roughness: 0.8 })
    );
    chimney.position.set(0.5, 1.8, 0.2);
    houseGroup.add(chimney);

    const smokePuff1 = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.18, 1),
      new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.9 })
    );
    smokePuff1.position.set(0.5, 2.3, 0.2);
    houseGroup.add(smokePuff1);

    const smokePuff2 = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.24, 1),
      new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.9 })
    );
    smokePuff2.position.set(0.58, 2.65, 0.25);
    houseGroup.add(smokePuff2);

    // Front door & porch awning
    const door = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.75, 0.08),
      new THREE.MeshStandardMaterial({ color: "#C47C58", roughness: 0.5 })
    );
    door.position.set(0, 0.38, 0.92);
    houseGroup.add(door);

    const porchRoof = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.08, 0.5),
      new THREE.MeshStandardMaterial({ color: "#F6D8C8", roughness: 0.6 })
    );
    porchRoof.position.set(0, 0.85, 1.1);
    houseGroup.add(porchRoof);

    // Windows with warm amber glow
    const windowMat = new THREE.MeshStandardMaterial({
      color: "#FEF3C7",
      emissive: "#F59E0B",
      emissiveIntensity: 0.35,
      roughness: 0.3,
    });
    const win1 = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.05), windowMat);
    win1.position.set(-0.55, 0.65, 0.91);
    houseGroup.add(win1);
    const win2 = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.05), windowMat);
    win2.position.set(0.55, 0.65, 0.91);
    houseGroup.add(win2);

    // Flower boxes under windows
    const flowerBoxMat = new THREE.MeshStandardMaterial({ color: "#F472B6", roughness: 0.7 });
    const fbox1 = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.1, 0.12), flowerBoxMat);
    fbox1.position.set(-0.55, 0.4, 0.94);
    houseGroup.add(fbox1);
    const fbox2 = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.1, 0.12), flowerBoxMat);
    fbox2.position.set(0.55, 0.4, 0.94);
    houseGroup.add(fbox2);

    // Cute Stylized Figurine Characters on the lawn ("Curious kids")
    const characterGroup = new THREE.Group();
    characterGroup.position.set(0.8, 0, 1.25);
    // Kid 1
    const kidHead = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 16, 16),
      new THREE.MeshStandardMaterial({ color: "#FCD34D", roughness: 0.5 })
    );
    kidHead.position.set(0, 0.45, 0);
    characterGroup.add(kidHead);
    const kidBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.16, 0.32, 12),
      new THREE.MeshStandardMaterial({ color: "#3B82F6", roughness: 0.6 })
    );
    kidBody.position.set(0, 0.2, 0);
    characterGroup.add(kidBody);
    // Kid 2
    const kid2Head = new THREE.Mesh(
      new THREE.SphereGeometry(0.13, 16, 16),
      new THREE.MeshStandardMaterial({ color: "#FCD34D", roughness: 0.5 })
    );
    kid2Head.position.set(0.3, 0.42, 0.1);
    characterGroup.add(kid2Head);
    const kid2Body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.15, 0.3, 12),
      new THREE.MeshStandardMaterial({ color: "#EC4899", roughness: 0.6 })
    );
    kid2Body.position.set(0.3, 0.18, 0.1);
    characterGroup.add(kid2Body);
    houseGroup.add(characterGroup);

    registerBuilding(houseGroup, "curiosity-house", "The Curiosity House");

    // -------------------------------------------------------------
    // BUILDING 2: MUSEUM OF CURIOSITY (Signature Projects Landmark)
    // -------------------------------------------------------------
    const museumGroup = new THREE.Group();
    museumGroup.position.set(0, 1.42, -0.2);

    // Tiered stepped base
    const base1 = new THREE.Mesh(
      new THREE.CylinderGeometry(1.7, 1.8, 0.25, 32),
      new THREE.MeshStandardMaterial({ color: "#FFFDF8", roughness: 0.5 })
    );
    base1.position.y = 0.125;
    museumGroup.add(base1);

    const base2 = new THREE.Mesh(
      new THREE.CylinderGeometry(1.4, 1.5, 0.2, 32),
      new THREE.MeshStandardMaterial({ color: "#F3EFFF", roughness: 0.55 })
    );
    base2.position.y = 0.35;
    museumGroup.add(base2);

    // Central cylindrical lavender glass exhibition hall
    const museumCylinder = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.25, 1.6, 32),
      new THREE.MeshStandardMaterial({
        color: "#E6E1FA",
        roughness: 0.2,
        metalness: 0.1,
        transparent: true,
        opacity: 0.92,
      })
    );
    museumCylinder.position.y = 1.25;
    museumGroup.add(museumCylinder);

    // Architectural curved ribs / pillars around the cylinder
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      const pillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.06, 1.7, 12),
        new THREE.MeshStandardMaterial({ color: "#9381FF", roughness: 0.4 })
      );
      pillar.position.set(Math.cos(angle) * 1.25, 1.25, Math.sin(angle) * 1.25);
      museumGroup.add(pillar);
    }

    // Floating spiral accent ring
    const ringGeo = new THREE.TorusGeometry(1.5, 0.05, 16, 48);
    const ringMat = new THREE.MeshStandardMaterial({
      color: "#A78BFA",
      emissive: "#8B5CF6",
      emissiveIntensity: 0.25,
      roughness: 0.3,
    });
    const accentRing = new THREE.Mesh(ringGeo, ringMat);
    accentRing.rotation.x = Math.PI / 3;
    accentRing.rotation.y = 0.2;
    accentRing.position.set(0, 1.35, 0);
    museumGroup.add(accentRing);

    // Grand Dome on top
    const museumDome = new THREE.Mesh(
      new THREE.SphereGeometry(1.0, 32, 24, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({
        color: "#9381FF",
        roughness: 0.25,
        metalness: 0.2,
      })
    );
    museumDome.position.y = 2.05;
    museumGroup.add(museumDome);

    // Beacon Spire on top of dome
    const spire = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.1, 1.0, 16),
      new THREE.MeshStandardMaterial({ color: "#E0E7FF", metalness: 0.6, roughness: 0.2 })
    );
    spire.position.y = 3.35;
    museumGroup.add(spire);

    const beaconOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 16, 16),
      new THREE.MeshStandardMaterial({
        color: "#FFFFFF",
        emissive: "#A855F7",
        emissiveIntensity: 0.8,
        roughness: 0.1,
      })
    );
    beaconOrb.position.y = 3.9;
    museumGroup.add(beaconOrb);

    registerBuilding(museumGroup, "museum-of-curiosity", "Museum of Curiosity");

    // -------------------------------------------------------------
    // BUILDING 3: THE EDITORIAL STUDIO (Experience & Roles)
    // -------------------------------------------------------------
    const studioGroup = new THREE.Group();
    studioGroup.position.set(3.4, 1.42, 2.0);

    // 2-Story Studio Building Body
    const studioBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 1.6, 1.7),
      new THREE.MeshStandardMaterial({ color: "#FFFDF5", roughness: 0.65 })
    );
    studioBody.position.y = 0.8;
    studioGroup.add(studioBody);

    // Stepped Amber Mansard Roof
    const studioRoof = new THREE.Mesh(
      new THREE.CylinderGeometry(0.9, 1.25, 0.6, 4),
      new THREE.MeshStandardMaterial({ color: "#FDECC8", roughness: 0.55 })
    );
    studioRoof.rotation.y = Math.PI / 4;
    studioRoof.position.y = 1.9;
    studioGroup.add(studioRoof);

    // Giant Stylized Open Book Sculpture on the Roof
    const bookGroup = new THREE.Group();
    bookGroup.position.set(0, 2.35, 0);
    const bookCover = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.05, 0.55),
      new THREE.MeshStandardMaterial({ color: "#D97706", roughness: 0.4 })
    );
    bookCover.rotation.z = 0.2;
    bookGroup.add(bookCover);
    const bookCoverRight = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.05, 0.55),
      new THREE.MeshStandardMaterial({ color: "#D97706", roughness: 0.4 })
    );
    bookCoverRight.rotation.z = -0.2;
    bookGroup.add(bookCoverRight);
    const bookPages = new THREE.Mesh(
      new THREE.BoxGeometry(0.72, 0.08, 0.5),
      new THREE.MeshStandardMaterial({ color: "#FFFBEB", roughness: 0.8 })
    );
    bookPages.position.y = 0.05;
    bookGroup.add(bookPages);
    studioGroup.add(bookGroup);

    // Studio Windows & Balcony
    const studioWinMat = new THREE.MeshStandardMaterial({
      color: "#FEF9C3",
      emissive: "#EAB308",
      emissiveIntensity: 0.25,
      roughness: 0.3,
    });
    for (let r = 0; r < 2; r++) {
      for (let c = -1; c <= 1; c++) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.42, 0.05), studioWinMat);
        win.position.set(c * 0.6, 0.5 + r * 0.6, 0.86);
        studioGroup.add(win);
      }
    }

    // DJS Polygon banner / publication signboard
    const banner = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 0.3, 0.06),
      new THREE.MeshStandardMaterial({ color: "#B45309", roughness: 0.5 })
    );
    banner.position.set(0, 1.45, 0.88);
    studioGroup.add(banner);

    registerBuilding(studioGroup, "editorial-studio", "The Editorial Studio");

    // -------------------------------------------------------------
    // BUILDING 4: THE DISCOVERY LAB (Skills & Research)
    // -------------------------------------------------------------
    const labGroup = new THREE.Group();
    labGroup.position.set(-3.3, 1.42, -2.4);

    // Main Lab Block
    const labBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 1.4, 1.8),
      new THREE.MeshStandardMaterial({ color: "#EBF5FC", roughness: 0.6 })
    );
    labBody.position.y = 0.7;
    labGroup.add(labBody);

    // Cylindrical Observatory Wing
    const labTower = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.8, 1.9, 24),
      new THREE.MeshStandardMaterial({ color: "#DBEAFE", roughness: 0.5 })
    );
    labTower.position.set(0.65, 0.95, 0);
    labGroup.add(labTower);

    const observatoryDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.75, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: "#93C5FD", roughness: 0.3, metalness: 0.2 })
    );
    observatoryDome.position.set(0.65, 1.9, 0);
    labGroup.add(observatoryDome);

    // Rotating Satellite Radar Dish
    const dishGroup = new THREE.Group();
    dishGroup.position.set(-0.6, 1.6, 0);
    const dishStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 0.4, 12),
      new THREE.MeshStandardMaterial({ color: "#64748B" })
    );
    dishGroup.add(dishStem);
    const dish = new THREE.Mesh(
      new THREE.SphereGeometry(0.4, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2.5),
      new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.3, side: THREE.DoubleSide })
    );
    dish.rotation.x = -Math.PI / 3;
    dish.position.set(0, 0.3, 0);
    dishGroup.add(dish);
    labGroup.add(dishGroup);

    // Dual Solar Panels
    const solarMat = new THREE.MeshStandardMaterial({
      color: "#1E3A8A",
      metalness: 0.8,
      roughness: 0.2,
    });
    const panel1 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.05, 0.5), solarMat);
    panel1.rotation.x = 0.3;
    panel1.position.set(-0.4, 1.45, 0.5);
    labGroup.add(panel1);

    // Glowing Data Cylinders (Telemetry tubes)
    const tubeMat = new THREE.MeshStandardMaterial({
      color: "#67E8F9",
      emissive: "#06B6D4",
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0.85,
    });
    for (let t = -1; t <= 1; t++) {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.9, 16), tubeMat);
      tube.position.set(t * 0.3 - 0.4, 0.6, 0.92);
      labGroup.add(tube);
    }

    registerBuilding(labGroup, "discovery-lab", "The Discovery Lab");

    // -------------------------------------------------------------
    // BUILDING 5: THE MINIATURE POST OFFICE (Contact & GitHub)
    // -------------------------------------------------------------
    const postGroup = new THREE.Group();
    postGroup.position.set(3.3, 1.42, -2.4);

    // Post Office Body (Rose pastel)
    const postBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 1.3, 1.7),
      new THREE.MeshStandardMaterial({ color: "#FFF0EC", roughness: 0.7 })
    );
    postBody.position.y = 0.65;
    postGroup.add(postBody);

    // Coral Hipped Roof
    const postRoof = new THREE.Mesh(
      new THREE.ConeGeometry(1.6, 0.7, 4),
      new THREE.MeshStandardMaterial({ color: "#FCA5A5", roughness: 0.6 })
    );
    postRoof.rotation.y = Math.PI / 4;
    postRoof.position.y = 1.65;
    postGroup.add(postRoof);

    // Integrated Clock Tower
    const tower = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 1.2, 0.65),
      new THREE.MeshStandardMaterial({ color: "#FFF0EC", roughness: 0.65 })
    );
    tower.position.set(0.6, 1.5, 0.3);
    postGroup.add(tower);

    const towerCap = new THREE.Mesh(
      new THREE.ConeGeometry(0.55, 0.6, 4),
      new THREE.MeshStandardMaterial({ color: "#EF4444", roughness: 0.5 })
    );
    towerCap.rotation.y = Math.PI / 4;
    towerCap.position.set(0.6, 2.4, 0.3);
    postGroup.add(towerCap);

    // Clock Face
    const clockFace = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.03, 16),
      new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.3 })
    );
    clockFace.rotation.x = Math.PI / 2;
    clockFace.position.set(0.6, 1.85, 0.64);
    postGroup.add(clockFace);

    // Miniature Red Postbox in front
    const postboxGroup = new THREE.Group();
    postboxGroup.position.set(-0.6, 0, 1.15);
    const pboxPillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.15, 0.45, 16),
      new THREE.MeshStandardMaterial({ color: "#DC2626", roughness: 0.4 })
    );
    pboxPillar.position.y = 0.225;
    postboxGroup.add(pboxPillar);
    const pboxCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.15, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: "#991B1B", roughness: 0.4 })
    );
    pboxCap.position.y = 0.45;
    postboxGroup.add(pboxCap);
    postGroup.add(postboxGroup);

    // Flagpole with waving pennant
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 1.5, 8),
      new THREE.MeshStandardMaterial({ color: "#E2E8F0", metalness: 0.7 })
    );
    pole.position.set(-0.8, 0.75, 1.0);
    postGroup.add(pole);
    const flag = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 0.24, 0.02),
      new THREE.MeshStandardMaterial({ color: "#2563EB", roughness: 0.4 })
    );
    flag.position.set(-0.6, 1.35, 1.0);
    postGroup.add(flag);

    registerBuilding(postGroup, "post-office", "The Miniature Post Office");

    interactiveMeshesRef.current = interactiveGroups;

    // -------------------------------------------------------------
    // 9. Miniature Trees, Streetlights & Environmental Details
    // -------------------------------------------------------------
    const treeTrunkMat = new THREE.MeshStandardMaterial({ color: "#A8714B", roughness: 0.9 });
    const treeFoliageColors = ["#86EFAC", "#6EE7B7", "#A7F3D0", "#FBCFE8", "#93C5FD"];

    // Plant 32 cute trees in organic clusters
    const treeCoords = [
      [-1.8, 2.5], [-2.3, 3.2], [-3.8, 1.0], [-4.2, 2.2],
      [-1.5, -2.5], [-2.2, -3.4], [-4.0, -1.2], [-3.9, -3.2],
      [1.8, 2.6], [2.4, 3.3], [4.1, 1.0], [4.2, 2.4],
      [1.7, -2.6], [2.2, -3.5], [4.0, -1.2], [3.9, -3.4],
      [-0.8, 2.9], [0.8, 2.9], [-0.9, -2.9], [0.9, -2.9],
      [-3.0, 0.2], [3.1, 0.2], [-4.4, 0], [4.4, 0],
      [-1.2, 1.8], [1.2, 1.8], [-1.2, -1.8], [1.2, -1.8]
    ];

    treeCoords.forEach(([tx, tz], i) => {
      const tree = new THREE.Group();
      const scale = 0.75 + (i % 5) * 0.12;
      tree.position.set(tx, 1.42, tz);

      // Trunk
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.06 * scale, 0.09 * scale, 0.45 * scale, 8), treeTrunkMat);
      trunk.position.y = 0.22 * scale;
      trunk.castShadow = true;
      tree.add(trunk);

      // Foliage
      const color = treeFoliageColors[i % treeFoliageColors.length];
      const foliageMat = new THREE.MeshStandardMaterial({ color, roughness: 0.7, flatShading: true });
      if (i % 3 === 0) {
        // Conical pine
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.35 * scale, 0.8 * scale, 8), foliageMat);
        cone.position.y = 0.65 * scale;
        cone.castShadow = true;
        tree.add(cone);
      } else {
        // Rounded fluffy foliage
        const sphere = new THREE.Mesh(new THREE.DodecahedronGeometry(0.38 * scale, 1), foliageMat);
        sphere.position.y = 0.55 * scale;
        sphere.castShadow = true;
        tree.add(sphere);
      }
      worldGroup.add(tree);
    });

    // Streetlights around loop road
    const lampMat = new THREE.MeshStandardMaterial({ color: "#64748B", metalness: 0.6 });
    const lampGlowMat = new THREE.MeshStandardMaterial({
      color: "#FEF08A",
      emissive: "#EAB308",
      emissiveIntensity: 0.6,
      roughness: 0.2,
    });
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI) / 6;
      const r = 2.15;
      const lx = Math.cos(angle) * r;
      const lz = Math.sin(angle) * r;
      const lamp = new THREE.Group();
      lamp.position.set(lx, 1.42, lz);

      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.6, 8), lampMat);
      post.position.y = 0.3;
      lamp.add(post);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), lampGlowMat);
      head.position.y = 0.6;
      lamp.add(head);

      worldGroup.add(lamp);
    }

    // -------------------------------------------------------------
    // 10. Fluffy Low-Poly Floating Clouds
    // -------------------------------------------------------------
    const cloudMat = new THREE.MeshStandardMaterial({
      color: "#FFFFFF",
      roughness: 0.9,
      flatShading: true,
      transparent: true,
      opacity: 0.95,
    });

    const cloudsGroup = new THREE.Group();
    scene.add(cloudsGroup);

    const cloudData: { mesh: THREE.Group; orbitRadius: number; speed: number; angle: number; y: number }[] = [];

    for (let c = 0; c < 7; c++) {
      const cloud = new THREE.Group();
      const numPuffs = 4 + (c % 3);
      for (let p = 0; p < numPuffs; p++) {
        const puff = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.55 + Math.random() * 0.35, 1),
          cloudMat
        );
        puff.position.set((p - numPuffs / 2) * 0.5, Math.random() * 0.2, Math.random() * 0.3);
        cloud.add(puff);
      }
      const orbitR = 9.5 + c * 1.8;
      const speed = 0.08 + (c % 4) * 0.03;
      const angle = (c * Math.PI * 2) / 7;
      const y = 3.5 + (c % 3) * 1.5;
      cloud.position.set(Math.cos(angle) * orbitR, y, Math.sin(angle) * orbitR);
      cloudsGroup.add(cloud);
      cloudData.push({ mesh: cloud, orbitRadius: orbitR, speed, angle, y });
    }

    // -------------------------------------------------------------
    // 11. Animated Birds
    // -------------------------------------------------------------
    const birdsGroup = new THREE.Group();
    scene.add(birdsGroup);
    const birdGeo = new THREE.ConeGeometry(0.08, 0.3, 3);
    const birdMat = new THREE.MeshStandardMaterial({ color: "#475569", roughness: 0.5 });
    const birds: { mesh: THREE.Group; angle: number; speed: number; radius: number; y: number }[] = [];

    for (let b = 0; b < 4; b++) {
      const bird = new THREE.Group();
      const wing1 = new THREE.Mesh(birdGeo, birdMat);
      wing1.rotation.z = Math.PI / 4;
      wing1.position.x = 0.12;
      bird.add(wing1);
      const wing2 = new THREE.Mesh(birdGeo, birdMat);
      wing2.rotation.z = -Math.PI / 4;
      wing2.position.x = -0.12;
      bird.add(wing2);
      bird.scale.set(0.7, 0.7, 0.7);
      birdsGroup.add(bird);
      birds.push({
        mesh: bird,
        angle: (b * Math.PI) / 2,
        speed: 0.4 + b * 0.1,
        radius: 6.0 + b * 1.2,
        y: 4.5 + b * 0.6,
      });
    }

    // -------------------------------------------------------------
    // 12. Animated Miniature Loop Car
    // -------------------------------------------------------------
    const carGroup = new THREE.Group();
    const carBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.25, 0.14, 0.4),
      new THREE.MeshStandardMaterial({ color: "#F59E0B", roughness: 0.4 })
    );
    carBody.position.y = 0.09;
    carGroup.add(carBody);
    const carCabin = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.12, 0.22),
      new THREE.MeshStandardMaterial({ color: "#FFFBEB", roughness: 0.2 })
    );
    carCabin.position.set(0, 0.2, -0.02);
    carGroup.add(carCabin);
    worldGroup.add(carGroup);
    let carAngle = 0;

    // -------------------------------------------------------------
    // 13. Raycasting & Interaction Logic
    // -------------------------------------------------------------
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onPointerMove = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const allMeshes: THREE.Mesh[] = [];
      interactiveGroups.forEach((g) => {
        g.traverse((c) => {
          if (c instanceof THREE.Mesh) allMeshes.push(c);
        });
      });

      const intersects = raycaster.intersectObjects(allMeshes);
      if (intersects.length > 0) {
        let rootObj: THREE.Object3D | null = intersects[0].object;
        while (rootObj && !rootObj.userData?.isBuilding && rootObj.parent) {
          rootObj = rootObj.parent;
        }

        if (rootObj && rootObj.userData?.buildingId) {
          const bId = rootObj.userData.buildingId;
          const found = PORTFOLIO_DATA.cityBuildings.find((b) => b.id === bId);
          if (found) {
            setHoveredBuilding(found);
            setHoverPos({ x: e.clientX, y: e.clientY });
            container.style.cursor = "pointer";
            return;
          }
        }
      }

      setHoveredBuilding(null);
      container.style.cursor = "grab";
    };

    const onPointerDown = () => {
      isDraggingRef.current = true;
      container.style.cursor = "grabbing";
    };

    const onPointerUp = () => {
      isDraggingRef.current = false;
      container.style.cursor = "grab";
    };

    const onClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const allMeshes: THREE.Mesh[] = [];
      interactiveGroups.forEach((g) => {
        g.traverse((c) => {
          if (c instanceof THREE.Mesh) allMeshes.push(c);
        });
      });

      const intersects = raycaster.intersectObjects(allMeshes);
      if (intersects.length > 0) {
        let rootObj: THREE.Object3D | null = intersects[0].object;
        while (rootObj && !rootObj.userData?.isBuilding && rootObj.parent) {
          rootObj = rootObj.parent;
        }

        if (rootObj && rootObj.userData?.buildingId) {
          const bId = rootObj.userData.buildingId;
          onSelectBuilding(bId);
          onViewModeChange("building");
          return;
        }
      }

      // If user clicked globe in orbit mode, zoom down to street level (Google Earth transition!)
      if (viewModeRef.current === "orbit") {
        const globeIntersects = raycaster.intersectObjects([globeMesh, islandMesh]);
        if (globeIntersects.length > 0) {
          onViewModeChange("street");
        }
      }
    };

    renderer.domElement.addEventListener("mousemove", onPointerMove);
    renderer.domElement.addEventListener("mousedown", onPointerDown);
    renderer.domElement.addEventListener("mouseup", onPointerUp);
    renderer.domElement.addEventListener("click", onClick);

    // -------------------------------------------------------------
    // 14. Resize Handling
    // -------------------------------------------------------------
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    // -------------------------------------------------------------
    // 15. Render Loop with Smooth Camera Interpolation
    // -------------------------------------------------------------
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Smooth camera and controls.target interpolation (Google Earth zoom easing)
      if (isTransitioning) {
        const camLerpSpeed = 3.5 * delta;
        camera.position.lerp(targetCamPosRef.current, camLerpSpeed);
        controls.target.lerp(targetLookAtRef.current, camLerpSpeed);

        const dist = camera.position.distanceTo(targetCamPosRef.current);
        const targetDist = controls.target.distanceTo(targetLookAtRef.current);
        if (dist < 0.05 && targetDist < 0.05) {
          setIsTransitioning(false);
        }
      }

      controls.update();

      // Subtle atmospheric cloud drift
      cloudData.forEach((cd) => {
        cd.angle += cd.speed * delta * 0.15;
        cd.mesh.position.x = Math.cos(cd.angle) * cd.orbitRadius;
        cd.mesh.position.z = Math.sin(cd.angle) * cd.orbitRadius;
        cd.mesh.position.y = cd.y + Math.sin(elapsed + cd.angle) * 0.2;
      });

      // Animated birds gliding
      birds.forEach((b) => {
        b.angle += b.speed * delta * 0.4;
        b.mesh.position.x = Math.cos(b.angle) * b.radius;
        b.mesh.position.z = Math.sin(b.angle) * b.radius;
        b.mesh.position.y = b.y + Math.sin(elapsed * 2 + b.angle) * 0.25;
        b.mesh.rotation.y = -b.angle - Math.PI / 2;
        // Flap wings
        const wingL = b.mesh.children[0];
        const wingR = b.mesh.children[1];
        if (wingL && wingR) {
          const flap = Math.sin(elapsed * 12) * 0.4;
          wingL.rotation.z = Math.PI / 4 + flap;
          wingR.rotation.z = -Math.PI / 4 - flap;
        }
      });

      // Animated miniature loop car
      carAngle += delta * 0.35;
      const roadR = 2.65;
      carGroup.position.set(Math.cos(carAngle) * roadR, 1.45, Math.sin(carAngle) * roadR);
      carGroup.rotation.y = -carAngle + Math.PI / 2;

      // Rotate Discovery Lab satellite dish
      dishGroup.rotation.y = elapsed * 0.4;

      // Pulse Museum beacon
      beaconOrb.scale.setScalar(1 + Math.sin(elapsed * 3) * 0.15);

      // Subtle globe self-rotation only when in orbit mode and user isn't interacting
      if (viewModeRef.current === "orbit" && !isDraggingRef.current) {
        worldGroup.rotation.y += delta * 0.03;
      }

      renderer.render(scene, camera);
    };

    animate();
    setSceneReady(true);

    // Cleanup on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      renderer.domElement.removeEventListener("mousemove", onPointerMove);
      renderer.domElement.removeEventListener("mousedown", onPointerDown);
      renderer.domElement.removeEventListener("mouseup", onPointerUp);
      renderer.domElement.removeEventListener("click", onClick);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      scene.clear();
    };
  }, [onSelectBuilding, onViewModeChange]);

  return (
    <div className="relative w-full h-full select-none overflow-hidden">
      {/* 3D WebGL Canvas Container */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Floating 3D Hover Tooltip / Speech Bubble */}
      {hoveredBuilding && (
        <div
          className="fixed pointer-events-none z-30 transition-all duration-150 transform -translate-x-1/2 -translate-y-full mb-3"
          style={{ left: hoverPos.x, top: hoverPos.y }}
        >
          <div className="pastel-card p-3 rounded-2xl shadow-xl border border-white/90 min-w-[200px] text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: hoveredBuilding.accentColor }}
              />
              <span className="font-display font-bold text-xs text-pastel-charcoal uppercase tracking-wider">
                {hoveredBuilding.name}
              </span>
            </div>
            <p className="font-sans text-[11px] text-slate-600 line-clamp-2 leading-tight">
              {hoveredBuilding.tagline}
            </p>
            <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-center gap-1 text-[10px] font-mono text-purple-600 font-medium">
              <Sparkles className="w-3 h-3" /> Click to step inside
            </div>
          </div>
        </div>
      )}

      {/* Atmospheric Hint when in Orbit Mode */}
      {viewMode === "orbit" && (
        <div className="absolute bottom-28 sm:bottom-20 left-1/2 transform -translate-x-1/2 z-20 pointer-events-none">
          <div className="pastel-pill px-5 py-2.5 rounded-full shadow-lg border border-white/90 flex items-center gap-2 animate-bounce">
            <Compass className="w-4 h-4 text-purple-600 animate-spin" style={{ animationDuration: "8s" }} />
            <span className="font-display text-xs font-semibold text-slate-700">
              Drag to rotate the world • Click the globe or any building to explore
            </span>
          </div>
        </div>
      )}

      {/* Controls Overlay (Bottom Right) */}
      <div className="absolute bottom-6 right-6 z-20 flex flex-col gap-2">
        <button
          onClick={() => {
            if (controlsRef.current && cameraRef.current) {
              const current = cameraRef.current.position.clone();
              cameraRef.current.position.lerp(current.multiplyScalar(0.8), 0.5);
            }
          }}
          className="w-10 h-10 rounded-2xl pastel-card flex items-center justify-center text-slate-700 hover:text-purple-600 transition-all shadow-md active:scale-95"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={() => {
            if (controlsRef.current && cameraRef.current) {
              const current = cameraRef.current.position.clone();
              cameraRef.current.position.lerp(current.multiplyScalar(1.2), 0.5);
            }
          }}
          className="w-10 h-10 rounded-2xl pastel-card flex items-center justify-center text-slate-700 hover:text-purple-600 transition-all shadow-md active:scale-95"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={() => {
            onViewModeChange("orbit");
            onSelectBuilding("");
          }}
          className="w-10 h-10 rounded-2xl pastel-card flex items-center justify-center text-slate-700 hover:text-purple-600 transition-all shadow-md active:scale-95"
          title="Reset to Orbit View"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
