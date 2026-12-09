"use strict";

const SCHOOL = [10.7721, 106.6578];
const SCHOOL_LABEL = "Đại học Bách khoa – ĐHQG TP.HCM";
// GeoJSON/Leaflet positions are EPSG:4326; metric work uses UTM Zone 48N (WGS 84), EPSG:32648.
proj4.defs("EPSG:32648", "+proj=utm +zone=48 +datum=WGS84 +units=m +no_defs +type=crs");
const toMetric = (latLng) => proj4("EPSG:4326", "EPSG:32648", [latLng[1], latLng[0]]);
const distanceMeters = (a, b) => {
  const [ax, ay] = toMetric(a), [bx, by] = toMetric(b);
  return Math.hypot(ax - bx, ay - by);
};
const roomLayer = L.layerGroup();
const busLayer = L.layerGroup();
const map = L.map("map", { zoomControl: false, preferCanvas: true }).setView(SCHOOL, 15);
const circleLayer = L.layerGroup().addTo(map);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', maxZoom: 19
}).addTo(map);
L.control.zoom({ position: "bottomright" }).addTo(map);

const schoolIcon = L.divIcon({ className: "custom-pin", html: '<div class="school-marker"><svg viewBox="0 0 24 24" fill="none"><path d="m3 10 9-7 9 7v10H3V10Z" stroke="white" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 20v-7h6v7M3 10l9 7 9-7" stroke="white" stroke-width="1.7" stroke-linejoin="round"/></svg></div>', iconSize: [38, 38], iconAnchor: [19, 19] });
L.marker(SCHOOL, { icon: schoolIcon, zIndexOffset: 1000 }).addTo(map).bindPopup(`<div class="popup-title">${SCHOOL_LABEL}</div><div class="popup-address">Cơ sở Lý Thường Kiệt · Điểm trung tâm phân tích</div>`);

// Các vị trí trạm dưới đây là dữ liệu minh họa; thay bằng tọa độ khảo sát khi có dữ liệu thật.
const BUS_STOPS = [
  { name: "Trạm xe buýt Lý Thường Kiệt", point: [10.7732, 106.6612] },
  { name: "Trạm xe buýt Tô Hiến Thành", point: [10.7687, 106.6544] },
  { name: "Trạm xe buýt Thành Thái", point: [10.7773, 106.6688] },
  { name: "Trạm xe buýt Cách Mạng Tháng 8", point: [10.7692, 106.6485] },
  { name: "Trạm xe buýt Sư Vạn Hạnh", point: [10.7738, 106.6740] },
  { name: "Trạm xe buýt Bắc Hải", point: [10.7805, 106.6572] }
];

const $ = (selector) => document.querySelector(selector);
const fmtPrice = (n) => `${Number.isInteger(n) ? n : n.toFixed(1).replace(".", ",")} triệu`;
const distanceKm = (a, b) => distanceMeters(a, b) / 1000;
const median = (values) => {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
};
let rooms = [];
let markers = new Map();
let heatLayer = null;
let busEnabled = false;
let heatEnabled = false;
let radiusCircle = null;
let busRadiusLayers = [];
let geometryLayers = {};
let wardRing = null;
let wardEnabled = false;

function pointInPolygon(point, ring) {
  const [x, y] = toMetric(point);
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = toMetric([ring[i][1], ring[i][0]]);
    const [xj, yj] = toMetric([ring[j][1], ring[j][0]]);
    const crosses = ((yi > y) !== (yj > y)) && (x < ((xj - xi) * (y - yi)) / (yj - yi) + xi);
    if (crosses) inside = !inside;
  }
  return inside;
}

function withinSchoolBuffer(room, radiusMeters) {
  const point = [room.geometry.coordinates[1], room.geometry.coordinates[0]];
  return distanceMeters(point, SCHOOL) <= radiusMeters;
}

function withinAnyBusBuffer(room) {
  const point = [room.geometry.coordinates[1], room.geometry.coordinates[0]];
  return BUS_STOPS.some((stop) => distanceMeters(point, stop.point) <= 300);
}

function roomIcon(room, selected = false) {
  const status = room.properties.status === "available" ? "available" : "occupied";
  const className = `custom-pin ${status}${selected ? " selected" : ""}`;
  return L.divIcon({ className, html: `<div class="pin-wrap"><span class="pin-price">${fmtPrice(room.properties.price)}</span><i class="pin-pointer"></i></div>`, iconSize: [86, 42], iconAnchor: [43, 41] });
}

function popupContent(room, schoolDistance) {
  const p = room.properties;
  return `<div class="popup-title">${p.name}</div><div class="popup-address">${p.address}</div><div class="popup-price">${fmtPrice(p.price)}<small> / tháng</small></div><div class="popup-details">${p.area} m² · ${p.status === "available" ? "Còn phòng" : "Đã thuê"}</div><div class="popup-distance">Cách trường ${schoolDistance.toFixed(2)} km${p.busNearby ? " · Gần trạm xe buýt" : ""}</div>`;
}

function selectRoom(id, pan = true) {
  const room = rooms.find((item) => item.properties.id === id);
  if (!room) return;
  const marker = markers.get(id);
  marker.setIcon(roomIcon(room, true));
  document.querySelectorAll(".listing-card").forEach((card) => card.classList.toggle("selected", card.dataset.id === id));
  if (pan) { map.panTo(marker.getLatLng()); marker.openPopup(); }
}

function render() {
  const maxPrice = Number($("#price-range").value);
  const minArea = Number($("#area-filter").value);
  const status = $("#status-filter").value;
  const radiusKm = Number($("#radius-filter").value);
  const query = $("#search").value.trim().toLocaleLowerCase("vi");
  const visible = rooms.filter((room) => {
    const p = room.properties;
    const point = [room.geometry.coordinates[1], room.geometry.coordinates[0]];
    const matchesQuery = !query || `${p.name} ${p.address} ${p.id}`.toLocaleLowerCase("vi").includes(query);
    const matchesStatus = status === "all" || p.status === status;
    const matchesBus = !busEnabled || withinAnyBusBuffer(room);
    const matchesWard = !wardEnabled || !wardRing || pointInPolygon(point, wardRing);
    return p.price <= maxPrice && p.area >= minArea && matchesStatus && matchesQuery && matchesBus && matchesWard && withinSchoolBuffer(room, radiusKm * 1000);
  });
  $("#price-value").textContent = `${fmtPrice(maxPrice)}`;
  $("#price-range").style.background = `linear-gradient(90deg,var(--green) 0%,var(--green) ${(maxPrice - 1) / 9 * 100}%,#e8ece7 ${(maxPrice - 1) / 9 * 100}%)`;
  $("#result-count").textContent = `${visible.length} phòng`;
  const medianPrice = median(visible.map((room) => room.properties.price));
  const medianDistance = median(visible.map((room) => {
    const [lng, lat] = room.geometry.coordinates;
    return distanceKm([lat, lng], SCHOOL);
  }));
  const busNearbyCount = visible.filter(withinAnyBusBuffer).length;
  $("#metric-count").textContent = String(visible.length);
  $("#metric-price").textContent = medianPrice === null ? "—" : `${fmtPrice(medianPrice)}`;
  $("#metric-distance").textContent = medianDistance === null ? "—" : `${medianDistance.toFixed(2)} km`;
  $("#metric-bus").textContent = String(busNearbyCount);
  const areaText = minArea ? `diện tích ≥ ${minArea} m²` : "mọi diện tích";
  const statusText = status === "all" ? "mọi tình trạng" : status === "available" ? "còn phòng" : "đã thuê";
  const activeSpatialFilters = [busEnabled ? "gần trạm ≤ 300 m" : null, wardEnabled ? "trong polygon" : null].filter(Boolean);
  const queryText = query ? ` · từ khóa “${$("#search").value.trim()}”` : "";
  $("#stats-context").textContent = visible.length
    ? `Trên ${visible.length} phòng phù hợp · giá ≤ ${fmtPrice(maxPrice)} · ${areaText} · ${statusText} · bán kính ${radiusKm} km${activeSpatialFilters.length ? ` · ${activeSpatialFilters.join(" · ")}` : ""}${queryText}. Giá và khoảng cách là trung vị; gần trạm là số phòng trong 300 m.`
    : "Không có phòng phù hợp với bộ lọc hiện tại; các chỉ số trung vị được để trống.";

  roomLayer.clearLayers(); markers = new Map();
  for (const room of visible) {
    const p = room.properties;
    const point = [room.geometry.coordinates[1], room.geometry.coordinates[0]];
    const marker = L.marker(point, { icon: roomIcon(room), keyboard: true }).bindPopup(popupContent(room, distanceKm(point, SCHOOL)), { closeButton: false });
    marker.on("click", () => selectRoom(p.id, false));
    marker.addTo(roomLayer); markers.set(p.id, marker);
  }
  roomLayer.addTo(map);
  $("#listing-list").innerHTML = visible.length ? visible.map((room) => {
    const p = room.properties;
    const point = [room.geometry.coordinates[1], room.geometry.coordinates[0]];
    const distance = distanceKm(point, SCHOOL);
    return `<article class="listing-card" data-id="${p.id}" tabindex="0"><div class="listing-top"><span class="listing-name">${p.name}</span><span class="status ${p.status}">${p.status === "available" ? "Còn phòng" : "Đã thuê"}</span></div><div class="listing-address">${p.address}</div><div class="listing-bottom"><span class="listing-price">${fmtPrice(p.price)} <small>/ tháng</small></span><span class="listing-meta"><span>${p.area} m²</span><span>${distance.toFixed(1)} km</span></span></div></article>`;
  }).join("") : '<div class="empty-state">Không tìm thấy phòng phù hợp.<br>Thử nới bộ lọc hoặc tăng bán kính.</div>';
  document.querySelectorAll(".listing-card").forEach((card) => {
    const activate = () => selectRoom(card.dataset.id);
    card.addEventListener("click", activate);
    card.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); activate(); } });
  });
  updateHeatmap();
}

function updateHeatmap() {
  if (heatLayer) map.removeLayer(heatLayer);
  if (!heatEnabled || !rooms.length) return;
  const cheapPoints = rooms.filter((room) => room.properties.price <= 3 && room.properties.status === "available").map((room) => {
    const [lng, lat] = room.geometry.coordinates;
    return [lat, lng, Math.max(.25, (3.2 - room.properties.price) / 2.2)];
  });
  heatLayer = L.heatLayer(cheapPoints, { radius: 38, blur: 24, minOpacity: .28, maxZoom: 17, max: 1, gradient: { .15: "#466e9b", .4: "#50a99c", .65: "#f1cf68", 1: "#e15c37" } }).addTo(map);
}

function updateBusAnalysis() {
  busLayer.clearLayers();
  busRadiusLayers.forEach((layer) => map.removeLayer(layer)); busRadiusLayers = [];
  if (!busEnabled) return;
  const stopIcon = L.divIcon({ className: "custom-pin", html: '<div class="bus-marker">↗</div>', iconSize: [25, 25], iconAnchor: [12, 12] });
  BUS_STOPS.forEach((stop) => {
    L.marker(stop.point, { icon: stopIcon, zIndexOffset: 300 }).bindPopup(`<div class="popup-title">${stop.name}</div><div class="popup-address">Trạm xe buýt minh họa</div>`).addTo(busLayer);
    const circle = L.circle(stop.point, { radius: 300, color: "#df9653", weight: 1, opacity: .6, fillColor: "#e8a263", fillOpacity: .09, interactive: false });
    circle.addTo(map); busRadiusLayers.push(circle);
  });
  busLayer.addTo(map);
}

function updateSchoolBuffer() {
  if (radiusCircle) map.removeLayer(radiusCircle);
  const radius = Number($("#radius-filter").value) * 1000;
  const center = toMetric(SCHOOL);
  const ring = [];
  for (let bearing = 0; bearing <= 360; bearing += 4) {
    const angle = bearing * Math.PI / 180;
    const [lng, lat] = proj4("EPSG:32648", "EPSG:4326", [center[0] + radius * Math.sin(angle), center[1] + radius * Math.cos(angle)]);
    ring.push([lng, lat]);
  }
  radiusCircle = L.geoJSON({ type: "Feature", properties: { analysis: "buffer", radius_m: radius, crs: "EPSG:32648" }, geometry: { type: "Polygon", coordinates: [ring] } }, { style: { color: "#347454", weight: 1.2, opacity: .5, dashArray: "5 6", fillColor: "#347454", fillOpacity: .035 }, interactive: false }).addTo(circleLayer);
}

$("#price-range").addEventListener("input", render);
$("#area-filter").addEventListener("change", render);
$("#status-filter").addEventListener("change", render);
$("#radius-filter").addEventListener("change", () => { updateSchoolBuffer(); render(); });
$("#search").addEventListener("input", render);
$("#bus-toggle").addEventListener("click", (event) => { busEnabled = !busEnabled; event.currentTarget.classList.toggle("active", busEnabled); event.currentTarget.setAttribute("aria-pressed", String(busEnabled)); updateBusAnalysis(); render(); });
$("#heat-toggle").addEventListener("click", (event) => { heatEnabled = !heatEnabled; event.currentTarget.setAttribute("aria-pressed", String(heatEnabled)); updateHeatmap(); });
$("#school-focus").addEventListener("click", () => map.flyTo(SCHOOL, 15));
$("#show-polygon").addEventListener("change", (event) => { if (geometryLayers.ward) event.target.checked ? geometryLayers.ward.addTo(map) : map.removeLayer(geometryLayers.ward); });
$("#show-lines").addEventListener("change", (event) => { if (geometryLayers.route) event.target.checked ? geometryLayers.route.addTo(map) : map.removeLayer(geometryLayers.route); });
$("#ward-query").addEventListener("change", (event) => { wardEnabled = event.target.checked; render(); });
$("#reset").addEventListener("click", () => { $("#search").value = ""; $("#price-range").value = 5; $("#area-filter").value = 0; $("#status-filter").value = "all"; $("#radius-filter").value = 2; busEnabled = false; wardEnabled = false; heatEnabled = false; $("#bus-toggle").classList.remove("active"); $("#bus-toggle").setAttribute("aria-pressed", "false"); $("#ward-query").checked = false; $("#heat-toggle").setAttribute("aria-pressed", "false"); updateBusAnalysis(); updateSchoolBuffer(); render(); });
document.addEventListener("keydown", (event) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); $("#search").focus(); } if (event.key === "Escape") { $("#search").value = ""; render(); $("#search").blur(); } });

fetch("data/rooms.geojson").then((response) => { if (!response.ok) throw new Error(`GeoJSON HTTP ${response.status}`); return response.json(); }).then((data) => {
  if (data.type !== "FeatureCollection" || !Array.isArray(data.features)) throw new Error("GeoJSON không có dạng FeatureCollection hợp lệ.");
  rooms = data.features.filter((feature) => feature.geometry?.type === "Point" && Array.isArray(feature.geometry.coordinates) && feature.properties?.id);
  updateSchoolBuffer(); render();
}).catch((error) => {
  console.error("Không thể tải dữ liệu phòng trọ:", error);
  $("#result-count").textContent = "Lỗi tải";
  $("#listing-list").innerHTML = '<div class="empty-state">Không tải được GeoJSON. Hãy mở dự án bằng máy chủ cục bộ, ví dụ <code>python -m http.server 8000</code>, rồi vào <code>http://localhost:8000</code>.</div>';
});

fetch("data/transport-areas.geojson").then((response) => { if (!response.ok) throw new Error(`Geometry GeoJSON HTTP ${response.status}`); return response.json(); }).then((data) => {
  const routes = data.features.filter((feature) => feature.geometry?.type === "LineString");
  const ward = data.features.find((feature) => feature.geometry?.type === "Polygon");
  if (ward) {
    wardRing = ward.geometry.coordinates[0];
    geometryLayers.ward = L.geoJSON(ward, { style: { color: "#809b79", weight: 1.5, opacity: .75, dashArray: "4 5", fillColor: "#9ab38c", fillOpacity: .12 }, onEachFeature: (feature, layer) => layer.bindPopup(`<div class="popup-title">${feature.properties.name}</div><div class="popup-address">Ranh giới phường minh họa · EPSG:4326</div>`) }).addTo(map);
  }
  if (routes.length) {
    geometryLayers.route = L.geoJSON({ type: "FeatureCollection", features: routes }, { style: { color: "#547da0", weight: 3, opacity: .76, dashArray: "7 5" }, onEachFeature: (feature, layer) => layer.bindPopup(`<div class="popup-title">${feature.properties.name}</div><div class="popup-address">Tuyến buýt minh họa · dữ liệu đường</div>`) }).addTo(map);
  }
}).catch((error) => console.error("Không thể tải các lớp đường/vùng:", error));
