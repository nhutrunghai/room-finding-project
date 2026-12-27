import { fromUtm, toUtm } from "./coordinate-transform.js";

export function pointWithinBuffer(proj4, point, center, radiusMeters) {
  const [px, py] = toUtm(proj4, point);
  const [cx, cy] = toUtm(proj4, center);
  return Math.hypot(px - cx, py - cy) <= radiusMeters;
}

export function pointWithinAnyBuffer(proj4, point, centers, radiusMeters) {
  return centers.some((center) => pointWithinBuffer(proj4, point, center, radiusMeters));
}

// Creates a polygon approximation of a circular metric buffer and converts it
// back to [longitude, latitude] coordinates for Leaflet/GeoJSON rendering.
export function createBufferRing(proj4, center, radiusMeters, stepDegrees = 4) {
  const [centerX, centerY] = toUtm(proj4, center);
  const ring = [];

  for (let bearing = 0; bearing <= 360; bearing += stepDegrees) {
    const angle = (bearing * Math.PI) / 180;
    const x = centerX + radiusMeters * Math.sin(angle);
    const y = centerY + radiusMeters * Math.cos(angle);
    const [latitude, longitude] = fromUtm(proj4, x, y);
    ring.push([longitude, latitude]);
  }

  return ring;
}
