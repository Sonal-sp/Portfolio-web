import * as THREE from "three";

export const GLOBE_RADIUS = 3.25;

const UP = new THREE.Vector3(0, 1, 0);

/**
 * Converts spherical latitude & longitude (degrees) into 3D Cartesian coordinates.
 * lat: -90 (south) to +90 (north)
 * lon: -180 to +180 (0 faces +Z initially)
 */
export function latLonToVector3(
  lat: number,
  lon: number,
  radius: number = GLOBE_RADIUS
): THREE.Vector3 {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 90);

  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);

  return new THREE.Vector3(x, y, z);
}

/**
 * Returns a quaternion that rotates local +Y to align with the outward surface normal
 * at the given world position on the sphere.
 */
export function getSurfaceQuaternion(position: THREE.Vector3): THREE.Quaternion {
  const normal = position.clone().normalize();
  return new THREE.Quaternion().setFromUnitVectors(UP, normal);
}

/**
 * Computes a dramatic low-angle horizon-skim camera pose (inspired by miniature-planet flyover animations)
 * framing the landmark towering above the curved horizon.
 */
export function getLocationCameraTarget(
  lat: number,
  lon: number,
  orbitDistance: number = 6.6
): { position: THREE.Vector3; target: THREE.Vector3 } {
  const surfacePos = latLonToVector3(lat, lon, GLOBE_RADIUS);
  const normal = surfacePos.clone().normalize();

  // Compute local tangent directions along the surface so the camera looks slightly across the horizon
  const worldRef = Math.abs(normal.y) > 0.9 ? new THREE.Vector3(0, 0, 1) : UP;
  const east = new THREE.Vector3().crossVectors(worldRef, normal).normalize();
  const south = new THREE.Vector3().crossVectors(normal, east).normalize();

  const camDir = normal
    .clone()
    .addScaledVector(south, 0.42)
    .addScaledVector(east, 0.16)
    .normalize();

  return {
    position: camDir.multiplyScalar(orbitDistance),
    // Look near the base/mid-height of the landmark so horizon & sky gradient curve behind it
    target: surfacePos.clone().multiplyScalar(0.68),
  };
}

/**
 * Samples a continuous smooth flyover pose skimming across the planet's horizon
 * through the key landmarks (replicating the uploaded reference flyover video).
 */
export function sampleFlyoverPose(
  elapsedSec: number,
  focusDistance: number = 6.15
): { position: THREE.Vector3; target: THREE.Vector3 } {
  // Smooth continuous path cycling around latitude/longitude wave
  const angle = elapsedSec * 0.24;
  const lat = Math.sin(angle * 1.5) * 24 + 4;
  const lon = ((elapsedSec * 14) % 360) - 180;

  const ground = latLonToVector3(lat, lon, GLOBE_RADIUS);
  const normal = ground.clone().normalize();

  // Ahead point along the flyover direction for gentle horizon forward tilt
  const aheadLon = lon + 18;
  const aheadLat = Math.sin((angle + 0.16) * 1.5) * 24 + 4;
  const ahead = latLonToVector3(aheadLat, aheadLon, GLOBE_RADIUS + 0.35);

  const forward = ahead.clone().sub(ground).normalize();
  const camDir = normal
    .clone()
    .multiplyScalar(0.92)
    .addScaledVector(forward, -0.38)
    .normalize();

  const camDist = focusDistance + Math.sin(angle * 2.0) * 0.45;

  return {
    position: camDir.multiplyScalar(camDist),
    target: ahead.clone().multiplyScalar(0.74),
  };
}

/**
 * Computes responsive orbit camera distance so the entire 3D globe + clouds
 * remain comfortably framed on both wide desktop monitors and portrait phones.
 */
export function getResponsiveOrbitDistance(aspect: number, fovDeg: number = 44): number {
  if (aspect >= 0.95) return 10.6;
  const halfTan = Math.tan(THREE.MathUtils.degToRad(fovDeg / 2));
  const needed = 3.95 / Math.max(0.25, aspect * halfTan);
  return THREE.MathUtils.clamp(needed, 11.2, 19.2);
}
