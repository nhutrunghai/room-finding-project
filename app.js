"use strict";

const SCHOOL = [21.0468589, 105.7852091];
const SCHOOL_LABEL = "Trường Đại học Điện lực";
// GeoJSON/Leaflet positions are EPSG:4326; metric work uses UTM Zone 48N (WGS 84), EPSG:32648.
proj4.defs("EPSG:32648", "+proj=utm +zone=48 +datum=WGS84 +units=m +no_defs +type=crs");
const toMetric = (latLng) => proj4("EPSG:4326", "EPSG:32648", [latLng[1], latLng[0]]);
const distanceMeters = (a, b) => {
  const [ax, ay] = toMetric(a), [bx, by] = toMetric(b);
  return Math.hypot(ax - bx, ay - by);
};
const roomLayer = L.markerClusterGroup({
  showCoverageOnHover: false,
  spiderfyOnMaxZoom: true,
  zoomToBoundsOnClick: true,
  maxClusterRadius: 36,
  iconCreateFunction(cluster) {
    const count = cluster.getChildCount();
    return L.divIcon({
      html: `${pinGraphic}<span aria-label="${count} phòng">${count}</span>`,
      className: "room-cluster",
      iconSize: [36, 42],
      iconAnchor: [18, 41]
    });
  }
});
const busLayer = L.layerGroup();
const map = L.map("map", { zoomControl: false, preferCanvas: true }).setView(SCHOOL, 14);
const circleLayer = L.layerGroup().addTo(map);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom: 19
}).addTo(map);
L.control.zoom({ position: "bottomright" }).addTo(map);

const schoolIcon = L.divIcon({ className: "custom-pin", html: '<div class="school-marker"><svg viewBox="0 0 24 24" fill="none"><path d="m3 10 9-7 9 7v10H3V10Z" stroke="white" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 20v-7h6v7M3 10l9 7 9-7" stroke="white" stroke-width="1.7" stroke-linejoin="round"/></svg></div>', iconSize: [38, 38], iconAnchor: [19, 19] });
L.marker(SCHOOL, { icon: schoolIcon, zIndexOffset: 1000 }).addTo(map).bindPopup(`<div class="popup-title">${SCHOOL_LABEL}</div><div class="popup-address">236 Hoàng Quốc Việt, Hà Nội · Tâm phân tích</div>`);

// Các vị trí trạm dưới đây là dữ liệu minh họa; thay bằng tọa độ khảo sát khi có dữ liệu thật.
const BUS_STOPS = [
  { name: "Trạm xe buýt mẫu · Hoàng Quốc Việt", point: [21.0479589, 105.7887879] },
  { name: "Trạm xe buýt mẫu · Nghĩa Tân", point: [21.0434589, 105.7816303] },
  { name: "Trạm xe buýt mẫu · Nguyễn Văn Huyên", point: [21.0520589, 105.7967877] },
  { name: "Trạm xe buýt mẫu · Trần Cung", point: [21.0439589, 105.7754199] },
  { name: "Trạm xe buýt mẫu · Phạm Văn Đồng", point: [21.0485589, 105.8022612] },
  { name: "Trạm xe buýt mẫu · Đặng Thùy Trâm", point: [21.0552589, 105.7845775] }
];

const $ = (selector) => document.querySelector(selector);
const fmtPrice = (n) => `${Number.isInteger(n) ? n : n.toFixed(1).replace(".", ",")} triệu`;
const distanceKm = (a, b) => distanceMeters(a, b) / 1000;
const googleMapsPlaceUrl = (latLng) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${latLng[0]},${latLng[1]}`)}`;
const googleMapsDirectionsUrl = (latLng) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${latLng[0]},${latLng[1]}`)}&travelmode=walking`;
const median = (values) => {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
};

function enhanceSelect(select) {
  if (!select || select.dataset.customized) return;
  select.dataset.customized = "true";
  const shell = document.createElement("span");
  shell.className = "custom-select-shell";
  select.parentNode.insertBefore(shell, select);
  shell.appendChild(select);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "custom-select-button";
  button.setAttribute("aria-haspopup", "listbox");
  button.setAttribute("aria-expanded", "false");
  const menu = document.createElement("span");
  menu.className = "custom-select-menu";
  menu.setAttribute("role", "listbox");
  menu.hidden = true;

  const sync = () => {
    const selected = [...select.options].find((option) => option.value === select.value) ?? select.options[0];
    button.innerHTML = `<span>${selected?.textContent ?? ""}</span><i aria-hidden="true"></i>`;
    menu.querySelectorAll("[role=option]").forEach((option) => {
      option.classList.toggle("selected", option.dataset.value === select.value);
      option.setAttribute("aria-selected", String(option.dataset.value === select.value));
    });
  };

  [...select.options].forEach((option) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "custom-select-option";
    item.dataset.value = option.value;
    item.setAttribute("role", "option");
    item.textContent = option.textContent;
    item.addEventListener("click", () => {
      select.value = option.value;
      select.dispatchEvent(new Event("change", { bubbles: true }));
      close();
    });
    menu.appendChild(item);
  });

  const close = () => {
    menu.hidden = true;
    button.setAttribute("aria-expanded", "false");
    shell.classList.remove("open");
  };
  button.addEventListener("click", (event) => {
    event.preventDefault();
    const opening = menu.hidden;
    document.querySelectorAll(".custom-select-menu").forEach((other) => {
      other.hidden = true;
      other.parentElement.classList.remove("open");
      other.previousElementSibling?.setAttribute("aria-expanded", "false");
    });
    menu.hidden = !opening;
    button.setAttribute("aria-expanded", String(opening));
    shell.classList.toggle("open", opening);
  });
  select.addEventListener("change", sync);
  shell.append(button, menu);
  sync();
}

["#area-filter", "#status-filter", "#radius-filter", "#sort-filter"].forEach((selector) => enhanceSelect($(selector)));
document.addEventListener("click", (event) => {
  if (!event.target.closest(".custom-select-shell")) {
    document.querySelectorAll(".custom-select-menu").forEach((menu) => {
      menu.hidden = true;
      menu.parentElement.classList.remove("open");
      menu.previousElementSibling?.setAttribute("aria-expanded", "false");
    });
  }
});

let rooms = [];
const compareIds = new Set();
let markers = new Map();
let selectedRoomId = null;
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

const pinGraphic = `<svg viewBox="0 0 32 39" aria-hidden="true"><path d="M16 37C13 35 2 23 2 16a14 14 0 0 1 28 0c0 7-11 19-14 21Z" fill="currentColor" stroke="white" stroke-width="2.5"/><circle cx="16" cy="15" r="4.4" fill="white"/></svg>`;

function roomIcon(room, selected = false) {
  const status = room.properties.status === "available" ? "available" : "occupied";
  const className = `custom-pin ${status}${selected ? " selected" : ""}`;
  return L.divIcon({
    className,
    html: `${pinGraphic}<span class="pin-price" aria-hidden="true">${fmtPrice(room.properties.price)}</span>`,
    iconSize: [32, 39],
    iconAnchor: [16, 37],
    popupAnchor: [0, -32]
  });
}

function popupContent(room, schoolDistance) {
  const p = room.properties;
  const point = [room.geometry.coordinates[1], room.geometry.coordinates[0]];
  return `<div class="popup-title">${p.name}</div><div class="popup-address">${p.address}</div><div class="popup-price">${fmtPrice(p.price)}<small> / tháng</small></div><div class="popup-details">${p.area} m² · ${p.status === "available" ? "Còn phòng" : "Đã thuê"}</div><div class="popup-distance">Cách trường ${schoolDistance.toFixed(2)} km${withinAnyBusBuffer(room) ? " · Gần trạm xe buýt mẫu" : ""}</div><div class="popup-links"><a href="${googleMapsPlaceUrl(point)}" target="_blank" rel="noopener noreferrer">Xem địa điểm</a><a href="${googleMapsDirectionsUrl(point)}" target="_blank" rel="noopener noreferrer">Chỉ đường</a></div>`;
}

function selectRoom(id, pan = true) {
  const room = rooms.find((item) => item.properties.id === id);
  if (!room) return;
  const marker = markers.get(id);
  if (!marker) return;
  if (selectedRoomId !== id) {
    const previous = rooms.find((item) => item.properties.id === selectedRoomId);
    if (previous) markers.get(selectedRoomId)?.setIcon(roomIcon(previous));
  }
  selectedRoomId = id;
  marker.setIcon(roomIcon(room, true));
  document.querySelectorAll(".listing-card").forEach((card) => card.classList.toggle("selected", card.dataset.id === id));
  if (pan) roomLayer.zoomToShowLayer(marker, () => {
    if (markers.get(id) === marker) marker.openPopup();
  });
}

function roomDistanceKm(room) {
  const [lng, lat] = room.geometry.coordinates;
  return distanceKm([lat, lng], SCHOOL);
}

function sortRooms(items) {
  const mode = $("#sort-filter").value;
  return [...items].sort((a, b) => {
    if (mode === "distance-asc") return roomDistanceKm(a) - roomDistanceKm(b);
    if (mode === "area-desc") return b.properties.area - a.properties.area || a.properties.price - b.properties.price;
    return a.properties.price - b.properties.price || roomDistanceKm(a) - roomDistanceKm(b);
  });
}

function updatePriceChart(visible) {
  const bins = [
    { label: "≤ 2", count: visible.filter((room) => room.properties.price <= 2).length },
    { label: "2–3", count: visible.filter((room) => room.properties.price > 2 && room.properties.price <= 3).length },
    { label: "3–4", count: visible.filter((room) => room.properties.price > 3 && room.properties.price <= 4).length },
    { label: "4–5", count: visible.filter((room) => room.properties.price > 4 && room.properties.price <= 5).length },
    { label: "> 5", count: visible.filter((room) => room.properties.price > 5).length }
  ];
  const peak = Math.max(1, ...bins.map((bin) => bin.count));
  $("#price-chart-summary").textContent = `${visible.length} phòng theo bộ lọc hiện tại`;
  $("#price-chart-bars").innerHTML = bins.map((bin) => {
    const height = bin.count ? Math.max(8, (bin.count / peak) * 100) : 0;
    return `<div class="price-bar-column" aria-label="${bin.label} triệu: ${bin.count} phòng"><span class="price-bar-count">${bin.count}</span><div class="price-bar-track"><i class="price-bar-fill" style="height:${height}%"></i></div><span class="price-bar-label">${bin.label}</span></div>`;
  }).join("");
}

function renderComparePanel() {
  const selected = [...compareIds].map((id) => rooms.find((room) => room.properties.id === id)).filter(Boolean);
  const panel = $("#compare-panel");
  if (!selected.length) {
    panel.innerHTML = "";
    panel.hidden = true;
    return;
  }
  panel.hidden = false;
  panel.innerHTML = `<div class="compare-panel-top"><div><strong>So sánh phòng</strong><span>Đã chọn ${selected.length} / 3</span></div><button class="compare-clear" type="button">Xóa chọn</button></div><div class="compare-chips">${selected.map((room) => `<span class="compare-chip">${room.properties.id}<button type="button" data-remove-compare="${room.properties.id}" aria-label="Bỏ ${room.properties.id}">×</button></span>`).join("")}</div><button class="compare-open" type="button" ${selected.length < 2 ? "disabled" : ""}>So sánh ${selected.length} phòng</button>`;
  panel.querySelectorAll("[data-remove-compare]").forEach((button) => button.addEventListener("click", () => {
    compareIds.delete(button.dataset.removeCompare);
    render();
  }));
  panel.querySelector(".compare-clear").addEventListener("click", () => {
    compareIds.clear();
    render();
  });
  panel.querySelector(".compare-open").addEventListener("click", () => openComparison(selected));
}

function openComparison(selected) {
  if (selected.length < 2) return;
  const rows = [
    ["Giá thuê", (room) => `${fmtPrice(room.properties.price)} / tháng`],
    ["Diện tích", (room) => `${room.properties.area} m²`],
    ["Cách trường", (room) => `${roomDistanceKm(room).toFixed(2)} km`],
    ["Tình trạng", (room) => room.properties.status === "available" ? "Còn phòng" : "Đã thuê"],
    ["Gần trạm mẫu ≤ 300 m", (room) => withinAnyBusBuffer(room) ? "Có" : "Không"]
  ];
  $("#compare-table-wrap").innerHTML = `<table class="compare-table"><thead><tr><th>Tiêu chí</th>${selected.map((room) => `<th>${room.properties.id}<small>${room.properties.name}</small></th>`).join("")}</tr></thead><tbody>${rows.map(([label, value]) => `<tr><th>${label}</th>${selected.map((room) => `<td>${value(room)}</td>`).join("")}</tr>`).join("")}<tr><th>Địa chỉ mẫu</th>${selected.map((room) => `<td>${room.properties.address}</td>`).join("")}</tr></tbody></table>`;
  $("#compare-dialog").showModal();
}

function render() {
  const maxPrice = Number($("#price-range").value);
  const minArea = Number($("#area-filter").value);
  const status = $("#status-filter").value;
  const radiusKm = Number($("#radius-filter").value);
  const query = $("#search").value.trim().toLocaleLowerCase("vi");
  const visible = sortRooms(rooms.filter((room) => {
    const p = room.properties;
    const point = [room.geometry.coordinates[1], room.geometry.coordinates[0]];
    const matchesQuery = !query || `${p.name} ${p.address} ${p.id}`.toLocaleLowerCase("vi").includes(query);
    const matchesStatus = status === "all" || p.status === status;
    const matchesBus = !busEnabled || withinAnyBusBuffer(room);
    const matchesWard = !wardEnabled || !wardRing || pointInPolygon(point, wardRing);
    return p.price <= maxPrice && p.area >= minArea && matchesStatus && matchesQuery && matchesBus && matchesWard && withinSchoolBuffer(room, radiusKm * 1000);
  }));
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
  updatePriceChart(visible);

  roomLayer.clearLayers(); markers = new Map(); selectedRoomId = null;
  for (const room of visible) {
    const p = room.properties;
    const point = [room.geometry.coordinates[1], room.geometry.coordinates[0]];
    const marker = L.marker(point, { icon: roomIcon(room), keyboard: true, title: `${p.name} · ${fmtPrice(p.price)} · ${p.status === "available" ? "Còn phòng" : "Đã thuê"}` }).bindPopup(popupContent(room, distanceKm(point, SCHOOL)));
    marker.on("click", () => selectRoom(p.id, false));
    marker.addTo(roomLayer); markers.set(p.id, marker);
  }
  roomLayer.addTo(map);
  $("#listing-list").innerHTML = visible.length ? visible.map((room) => {
    const p = room.properties;
    const point = [room.geometry.coordinates[1], room.geometry.coordinates[0]];
    const distance = distanceKm(point, SCHOOL);
    const isCompared = compareIds.has(p.id);
    const compareDisabled = compareIds.size >= 3 && !isCompared;
    return `<article class="listing-card" data-id="${p.id}" tabindex="0"><div class="listing-top"><span class="listing-name">${p.name}</span><span class="status ${p.status}">${p.status === "available" ? "Còn phòng" : "Đã thuê"}</span></div><div class="listing-address"><a class="address-link" href="${googleMapsPlaceUrl(point)}" target="_blank" rel="noopener noreferrer" title="Mở vị trí này trong Google Maps">${p.address} ↗</a></div><div class="listing-bottom"><span class="listing-price">${fmtPrice(p.price)} <small>/ tháng</small></span><span class="listing-meta"><span>${p.area} m²</span><span>${distance.toFixed(1)} km</span></span></div><button class="compare-toggle ${isCompared ? "is-compared" : ""}" type="button" data-compare-id="${p.id}" aria-pressed="${isCompared}" ${compareDisabled ? "disabled" : ""}>${isCompared ? "Đã chọn so sánh" : "+ So sánh"}</button></article>`;
  }).join("") : '<div class="empty-state">Không tìm thấy phòng phù hợp.<br>Thử nới bộ lọc hoặc tăng bán kính.</div>';
  document.querySelectorAll(".listing-card").forEach((card) => {
    const activate = () => selectRoom(card.dataset.id);
    card.addEventListener("click", activate);
    card.querySelector(".address-link")?.addEventListener("click", (event) => event.stopPropagation());
    card.querySelector(".compare-toggle")?.addEventListener("click", (event) => {
      event.stopPropagation();
      const id = event.currentTarget.dataset.compareId;
      if (compareIds.has(id)) compareIds.delete(id);
      else if (compareIds.size < 3) compareIds.add(id);
      render();
    });
    card.addEventListener("keydown", (event) => { if ((event.key === "Enter" || event.key === " ") && !event.target.closest("button, a")) { event.preventDefault(); activate(); } });
  });
  renderComparePanel();
  updateHeatmap();
}

function updateHeatmap() {
  if (heatLayer) map.removeLayer(heatLayer);
  if (!heatEnabled || !rooms.length) return;
  const cheapPoints = rooms.filter((room) => room.properties.price <= 3 && room.properties.status === "available").map((room) => {
    const [lng, lat] = room.geometry.coordinates;
    return [lat, lng, Math.max(.25, (3.2 - room.properties.price) / 2.2)];
  });
  heatLayer = L.heatLayer(cheapPoints, { radius: 42, blur: 22, minOpacity: .42, maxZoom: 17, max: 1, gradient: { .15: "#466e9b", .4: "#50a99c", .65: "#f1cf68", 1: "#e15c37" } }).addTo(map);
}

function updateBusAnalysis() {
  busLayer.clearLayers();
  busRadiusLayers.forEach((layer) => map.removeLayer(layer)); busRadiusLayers = [];
  if (!busEnabled) return;
  const stopIcon = L.divIcon({ className: "custom-pin", html: '<div class="bus-marker">↗</div>', iconSize: [25, 25], iconAnchor: [12, 12] });
  BUS_STOPS.forEach((stop) => {
    L.marker(stop.point, { icon: stopIcon, zIndexOffset: 300 }).bindPopup(`<div class="popup-title">${stop.name}</div><div class="popup-address">Trạm xe buýt minh họa</div>`).addTo(busLayer);
    const circle = L.circle(stop.point, { radius: 300, color: "#b86119", weight: 2, opacity: .9, fillColor: "#e69746", fillOpacity: .14, interactive: false });
    circle.addTo(map); busRadiusLayers.push(circle);
  });
  busLayer.addTo(map);
}

function updateSchoolBuffer() {
  const radius = Number($("#radius-filter").value) * 1000;
  const center = toMetric(SCHOOL);
  const ring = [];
  for (let bearing = 0; bearing <= 360; bearing += 4) {
    const angle = bearing * Math.PI / 180;
    const [lng, lat] = proj4("EPSG:32648", "EPSG:4326", [center[0] + radius * Math.sin(angle), center[1] + radius * Math.cos(angle)]);
    ring.push([lng, lat]);
  }
  circleLayer.clearLayers();
  radiusCircle = L.geoJSON({ type: "Feature", properties: { analysis: "buffer", radius_m: radius, crs: "EPSG:32648" }, geometry: { type: "Polygon", coordinates: [ring] } }, { style: { color: "#397fdf", weight: 2, opacity: .9, fillColor: "#62a7ee", fillOpacity: .035 }, interactive: false }).addTo(circleLayer);
}

$("#price-range").addEventListener("input", render);
$("#area-filter").addEventListener("change", render);
$("#status-filter").addEventListener("change", render);
$("#sort-filter").addEventListener("change", render);
$("#radius-filter").addEventListener("change", () => { updateSchoolBuffer(); render(); });
$("#search").addEventListener("input", render);
$("#bus-toggle").addEventListener("click", (event) => { busEnabled = !busEnabled; event.currentTarget.classList.toggle("active", busEnabled); event.currentTarget.setAttribute("aria-pressed", String(busEnabled)); updateBusAnalysis(); render(); });
$("#heat-toggle").addEventListener("click", (event) => { heatEnabled = !heatEnabled; event.currentTarget.setAttribute("aria-pressed", String(heatEnabled)); updateHeatmap(); });
$("#school-focus").addEventListener("click", () => {
  if (radiusCircle) map.fitBounds(radiusCircle.getBounds(), { padding: [35, 35] });
  else map.setView(SCHOOL, 14);
});
$("#show-polygon").addEventListener("change", (event) => { if (geometryLayers.ward) event.target.checked ? geometryLayers.ward.addTo(map) : map.removeLayer(geometryLayers.ward); });
$("#show-lines").addEventListener("change", (event) => { if (geometryLayers.route) event.target.checked ? geometryLayers.route.addTo(map) : map.removeLayer(geometryLayers.route); });
$("#ward-query").addEventListener("change", (event) => { wardEnabled = event.target.checked; render(); });
function setupPanelToggle(buttonSelector, paneSelector, collapsedClass, label) {
  const button = $(buttonSelector);
  const pane = $(paneSelector);
  const layout = $(".layout");
  if (!button || !pane || !layout) return;
  const sync = (collapsed) => {
    button.setAttribute("aria-expanded", String(!collapsed));
    button.setAttribute("aria-label", collapsed ? `Hiện ${label}` : `Ẩn ${label}`);
    button.title = collapsed ? `Hiện ${label}` : `Ẩn ${label}`;
    button.classList.toggle("is-collapsed", collapsed);
  };
  button.addEventListener("click", () => {
    const collapsed = pane.classList.toggle("is-collapsed");
    layout.classList.toggle(collapsedClass, collapsed);
    sync(collapsed);
    window.setTimeout(() => map.invalidateSize(), 220);
  });
  sync(false);
}
setupPanelToggle("#toggle-results", ".results-pane", "results-collapsed", "danh sách phòng");
setupPanelToggle("#toggle-filters", ".filter-pane", "filters-collapsed", "bộ lọc");
$("#reset").addEventListener("click", () => { $("#search").value = ""; $("#price-range").value = 5; $("#area-filter").value = 0; $("#status-filter").value = "all"; $("#radius-filter").value = 2; $("#sort-filter").value = "price-asc"; busEnabled = false; wardEnabled = false; heatEnabled = false; compareIds.clear(); $("#bus-toggle").classList.remove("active"); $("#bus-toggle").setAttribute("aria-pressed", "false"); $("#ward-query").checked = false; $("#heat-toggle").setAttribute("aria-pressed", "false"); updateBusAnalysis(); updateSchoolBuffer(); render(); });
$("#compare-close").addEventListener("click", () => $("#compare-dialog").close());
$("#compare-dialog").addEventListener("click", (event) => { if (event.target === $("#compare-dialog")) $("#compare-dialog").close(); });
document.addEventListener("keydown", (event) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); $("#search").focus(); } if (event.key === "Escape") { $("#search").value = ""; render(); $("#search").blur(); } });

fetch("data/rooms.geojson?v=20261221-epu").then((response) => { if (!response.ok) throw new Error(`GeoJSON HTTP ${response.status}`); return response.json(); }).then((data) => {
  if (data.type !== "FeatureCollection" || !Array.isArray(data.features)) throw new Error("GeoJSON không có dạng FeatureCollection hợp lệ.");
  rooms = data.features.filter((feature) => feature.geometry?.type === "Point" && Array.isArray(feature.geometry.coordinates) && feature.properties?.id);
  updateSchoolBuffer(); render();
}).catch((error) => {
  console.error("Không thể tải dữ liệu phòng trọ:", error);
  $("#result-count").textContent = "Lỗi tải";
  $("#listing-list").innerHTML = '<div class="empty-state">Không tải được GeoJSON. Hãy mở dự án bằng máy chủ cục bộ, ví dụ <code>python -m http.server 8000</code>, rồi vào <code>http://localhost:8000</code>.</div>';
});

fetch("data/transport-areas.geojson?v=20261221-epu").then((response) => { if (!response.ok) throw new Error(`Geometry GeoJSON HTTP ${response.status}`); return response.json(); }).then((data) => {
  const routes = data.features.filter((feature) => feature.geometry?.type === "LineString");
  const ward = data.features.find((feature) => feature.geometry?.type === "Polygon");
  if (ward) {
    wardRing = ward.geometry.coordinates[0];
    geometryLayers.ward = L.geoJSON(ward, { style: { color: "#72506b", weight: 3, opacity: .96, dashArray: "8 5", fillColor: "#a98da2", fillOpacity: .11 }, onEachFeature: (feature, layer) => layer.bindPopup(`<div class="popup-title">${feature.properties.name}</div><div class="popup-address">Ranh giới phường minh họa · EPSG:4326</div>`) }).addTo(map);
  }
  if (routes.length) {
    geometryLayers.route = L.geoJSON({ type: "FeatureCollection", features: routes }, { style: { color: "#547da0", weight: 3, opacity: .76, dashArray: "7 5" }, onEachFeature: (feature, layer) => layer.bindPopup(`<div class="popup-title">${feature.properties.name}</div><div class="popup-address">Tuyến buýt minh họa · dữ liệu đường</div>`) }).addTo(map);
  }
}).catch((error) => console.error("Không thể tải các lớp đường/vùng:", error));
