import { toUtm } from "./coordinate-transform.js";

// Ray-casting test. Both the point and polygon ring are [lat, longitude]
// pairs at the public API boundary; metric conversion keeps the operation
// consistent with the rest of the spatial calculations.
export function pointInPolygon(proj4, point, ring) {
  if (!Array.isArray(ring) || !ring.length) return false;
  const first = ring[0];
  if (typeof first?.[0] !== "number") {
    if (typeof first?.[0]?.[0] === "number") {
      const outerRing = first;
      const insideOuter = pointInPolygon(proj4, point, outerRing);
      const insideHole = ring.slice(1).some((hole) => pointInPolygon(proj4, point, hole));
      return insideOuter && !insideHole;
    }
    return ring.some((candidate) => pointInPolygon(proj4, point, candidate));
  }

  const [x, y] = toUtm(proj4, point);
  let inside = false;

  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = toUtm(proj4, [ring[i][1], ring[i][0]]);
    const [xj, yj] = toUtm(proj4, [ring[j][1], ring[j][0]]);
    const crosses =
      ((yi > y) !== (yj > y)) &&
      (x < ((xj - xi) * (y - yi)) / (yj - yi) + xi);
    if (crosses) inside = !inside;
  }

  return inside;
}
