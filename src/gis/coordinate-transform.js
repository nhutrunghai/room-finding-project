// Coordinate helpers used by every spatial operation in the WebGIS.
// GeoJSON/Leaflet use EPSG:4326 as [longitude, latitude].
// Metric calculations use WGS 84 / UTM Zone 48N (EPSG:32648).
export const WGS84 = "EPSG:4326";
export const HANOI_UTM = "EPSG:32648";

export function defineHanoiProjection(proj4) {
  proj4.defs(
    HANOI_UTM,
    "+proj=utm +zone=48 +datum=WGS84 +units=m +no_defs +type=crs"
  );
}

export function toMetric(proj4, latLng) {
  return toUtm(proj4, latLng);
}

export function toUtm(proj4, latLng) {
  return proj4(WGS84, HANOI_UTM, [latLng[1], latLng[0]]);
}

export function fromUtm(proj4, x, y) {
  const [longitude, latitude] = proj4(HANOI_UTM, WGS84, [x, y]);
  return [latitude, longitude];
}

export function distanceMeters(proj4, a, b) {
  const [ax, ay] = toUtm(proj4, a);
  const [bx, by] = toUtm(proj4, b);
  return Math.hypot(ax - bx, ay - by);
}

export function distanceKm(proj4, a, b) {
  return distanceMeters(proj4, a, b) / 1000;
}
