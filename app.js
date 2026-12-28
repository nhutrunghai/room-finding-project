"use strict";

import {
  defineHanoiProjection,
  distanceKm,
  distanceMeters
} from "./src/gis/coordinate-transform.js";
import { pointInPolygon } from "./src/gis/point-in-polygon.js";
import {
  createBufferRing,
  pointWithinAnyBuffer,
  pointWithinBuffer
} from "./src/gis/buffer.js";
import {
  filterRooms,
  roomPoint,
  sortRooms
} from "./src/gis/spatial-filter.js";
import { cheapRoomHeatPoints } from "./src/gis/heatmap.js";

const SCHOOL = [21.0468589, 105.7852091];
const SCHOOL_LABEL = "Trường Đại học Điện lực";
const BUS_BUFFER_METERS = 300;
// Dữ liệu hiển thị dùng EPSG:4326; các phép đo theo mét dùng EPSG:32648.
defineHanoiProjection(proj4);
const roomLayer = L.layerGroup();
/*
  Từng dùng marker cluster để gom các phòng gần nhau khi thu nhỏ bản đồ.
  Hiện tại tạm tắt để mỗi phòng được hiển thị trực tiếp bằng một marker riêng,
  giúp người dùng dễ chọn và xem popup trong lúc thuyết trình.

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
*/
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

/**
 * Định dạng giá trị tính theo triệu đồng để hiển thị trên giao diện.
 *
 * @param {number} n Giá trị giá thuê theo triệu đồng.
 * @returns {string} Chuỗi đã định dạng, ví dụ `2,5 triệu`.
 */
const fmtPrice = (n) => `${Number.isInteger(n) ? n : n.toFixed(1).replace(".", ",")} triệu`;

/**
 * Tạo nhãn giá; giá bằng 0 được xem là chưa có dữ liệu.
 *
 * @param {number} price Giá thuê theo triệu đồng/tháng.
 * @returns {string} Nhãn giá hiển thị.
 */
const roomPriceLabel = (price) => Number(price) > 0 ? fmtPrice(price) : "Chưa rõ giá";

/**
 * Đổi mã trạng thái trong dữ liệu sang nhãn tiếng Việt.
 *
 * @param {string} status Mã trạng thái của phòng.
 * @returns {string} Nhãn `Còn phòng`, `Đã thuê` hoặc `Chưa rõ`.
 */
const roomStatusLabel = (status) => ({
  available: "Còn phòng",
  occupied: "Đã thuê",
  unknown: "Chưa rõ"
}[status] || "Chưa rõ");

/**
 * Tạo URL Google Maps để tìm một tọa độ.
 *
 * @param {[number, number]} latLng Tọa độ dạng [vĩ độ, kinh độ].
 * @returns {string} URL tìm kiếm vị trí trên Google Maps.
 */
const googleMapsPlaceUrl = (latLng) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${latLng[0]},${latLng[1]}`)}`;

/**
 * Tạo URL Google Maps chỉ đường đi bộ tới một tọa độ.
 *
 * @param {[number, number]} latLng Tọa độ đích dạng [vĩ độ, kinh độ].
 * @returns {string} URL chỉ đường.
 */
const googleMapsDirectionsUrl = (latLng) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${latLng[0]},${latLng[1]}`)}&travelmode=walking`;

/**
 * Tính trung vị của một danh sách số.
 *
 * Trung vị được dùng cho giá và khoảng cách tổng quan vì ít bị ảnh hưởng
 * bởi một vài phòng có giá hoặc khoảng cách quá khác biệt.
 *
 * @param {number[]} values Danh sách số cần tính trung vị.
 * @returns {number|null} Giá trị trung vị hoặc `null` nếu danh sách rỗng.
 */
const median = (values) => {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
};

/**
 * Đổi mã lựa chọn giá trong dropdown thành cận dưới và cận trên.
 *
 * @param {string} value Mã khoảng giá, ví dụ `2-3` hoặc `7-plus`.
 * @returns {{min: number|null, max: number|null}} Khoảng giá theo triệu đồng.
 */
const parsePriceRange = (value) => {
  if (!value || value === "all") return { min: null, max: null };
  if (value === "7-plus") return { min: 7, max: null };
  const [min, max] = value.split("-").map(Number);
  return { min: Number.isFinite(min) ? min : null, max: Number.isFinite(max) ? max : null };
};

/**
 * Thay select HTML mặc định bằng dropdown tùy biến của giao diện.
 *
 * Select gốc vẫn được giữ lại để lưu giá trị và phát sự kiện `change`.
 * Dropdown mới chỉ là lớp giao diện, nên phần lọc vẫn đọc giá trị từ
 * select gốc và không bị phụ thuộc vào CSS của menu tùy biến.
 *
 * @param {HTMLSelectElement} select Select cần nâng cấp giao diện.
 * @returns {void}
 */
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

["#category-filter", "#price-filter", "#area-filter", "#status-filter", "#radius-filter", "#sort-filter"].forEach((selector) => enhanceSelect($(selector)));
document.addEventListener("click", (event) => {
  if (!event.target.closest(".custom-select-shell")) {
    document.querySelectorAll(".custom-select-menu").forEach((menu) => {
      menu.hidden = true;
      menu.parentElement.classList.remove("open");
      menu.previousElementSibling?.setAttribute("aria-expanded", "false");
    });
  }
  if (event.target.closest(".gis-popup-close")) {
    map.closePopup();
  }
  const galleryControl = event.target.closest("[data-gallery-direction]");
  if (galleryControl) {
    event.preventDefault();
    event.stopPropagation();
    const gallery = galleryControl.closest(".gis-popup-gallery");
    if (gallery) {
      const images = JSON.parse(decodeURIComponent(gallery.dataset.galleryImages || "%5B%5D"));
      const current = Number(gallery.dataset.galleryIndex || 0);
      updatePopupGallery(gallery, current + Number(galleryControl.dataset.galleryDirection), images);
    }
  }
});

document.addEventListener("touchstart", (event) => {
  const gallery = event.target.closest(".gis-popup-gallery");
  if (gallery) gallery.dataset.touchStartX = String(event.changedTouches[0]?.clientX ?? "");
}, { passive: true });

document.addEventListener("touchend", (event) => {
  const gallery = event.target.closest(".gis-popup-gallery");
  if (!gallery || !gallery.dataset.touchStartX) return;
  const startX = Number(gallery.dataset.touchStartX);
  const endX = Number(event.changedTouches[0]?.clientX);
  const delta = endX - startX;
  delete gallery.dataset.touchStartX;
  if (Math.abs(delta) < 35) return;
  const images = JSON.parse(decodeURIComponent(gallery.dataset.galleryImages || "%5B%5D"));
  const current = Number(gallery.dataset.galleryIndex || 0);
  updatePopupGallery(gallery, current + (delta < 0 ? 1 : -1), images);
}, { passive: true });

let rooms = [];
const compareIds = new Set();
let markers = new Map();
let selectedRoomId = null;
let heatLayer = null;
let visibleRooms = [];
let busEnabled = false;
let heatEnabled = false;
let radiusCircle = null;
let busRadiusLayers = [];
let geometryLayers = {};
let wardRing = null;
let wardEnabled = false;

const pinGraphic = `<svg viewBox="0 0 32 39" aria-hidden="true"><path d="M16 37C13 35 2 23 2 16a14 14 0 0 1 28 0c0 7-11 19-14 21Z" fill="currentColor" stroke="white" stroke-width="2.5"/><circle cx="16" cy="15" r="4.4" fill="white"/></svg>`;

/**
 * Tạo icon Leaflet cho một phòng trọ.
 *
 * Màu marker được CSS quyết định dựa trên trạng thái `available`,
 * `occupied` hoặc `unknown`. Khi phòng được chọn, lớp `selected` được
 * thêm vào để làm nổi bật marker trên bản đồ.
 *
 * @param {object} room Feature phòng trọ.
 * @param {boolean} selected Phòng có đang được chọn hay không.
 * @returns {object} Đối tượng icon dùng bởi Leaflet.
 */
function roomIcon(room, selected = false) {
  const status = room.properties.status || "unknown";
  const className = `custom-pin ${status}${selected ? " selected" : ""}`;
  return L.divIcon({
    className,
    html: '<span class="gis-marker-dot" aria-hidden="true"></span>',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -14]
  });
}

/**
 * Escape dữ liệu trước khi chèn vào chuỗi HTML của popup.
 *
 * Dữ liệu bài đăng đến từ API hoặc Facebook nên không được chèn trực tiếp
 * vào HTML. Hàm này thay các ký tự đặc biệt để tránh phá vỡ giao diện
 * và giảm rủi ro chèn mã HTML ngoài ý muốn.
 *
 * @param {*} value Giá trị cần hiển thị.
 * @returns {string} Chuỗi an toàn để chèn vào HTML.
 */
function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/**
 * Bọc một đoạn path SVG thành icon dùng trong popup.
 *
 * @param {string} path Nội dung hình học SVG.
 * @returns {string} Mã SVG hoàn chỉnh.
 */
const popupIcon = (path) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${path}</svg>`;
const popupIcons = {
  image: popupIcon('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.4"/><path d="m4.5 17 4.4-4.4 3.3 3.3 2.4-2.4 4.9 4.9"/>'),
  pin: popupIcon('<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>'),
  phone: popupIcon('<path d="M7.1 4.5 9.2 4l1.7 4-2 1.5a14.5 14.5 0 0 0 5.6 5.6l1.5-2 4 1.7-.5 2.1a2 2 0 0 1-2.2 1.5C10.8 17.4 6.6 13.2 5.6 6.7a2 2 0 0 1 1.5-2.2Z"/>'),
  route: popupIcon('<path d="M5 19c3.5-1.2 4.1-6 7-7.3 2.4-1.1 4.2.7 6.5-.5 1.1-.6 1.5-1.6 1.5-2.7"/><circle cx="5" cy="19" r="2"/><circle cx="20" cy="8.5" r="2"/>'),
  spark: popupIcon('<path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z"/><path d="m19 16 .6 2.1L22 19l-2.4.9L19 22l-.6-2.1L16 19l2.4-.9L19 16Z"/>'),
  close: popupIcon('<path d="m7 7 10 10M17 7 7 17"/>')
};

/**
 * Chuẩn hóa confidence về phần trăm để hiển thị.
 *
 * Backend có thể trả confidence theo dạng 0..1 hoặc 0..100. Hàm nhận diện
 * cả hai dạng và đưa về một số nguyên phần trăm duy nhất.
 *
 * @param {number|string} value Giá trị confidence từ API.
 * @returns {number|null} Phần trăm từ 1 đến 100, hoặc `null` nếu không hợp lệ.
 */
function confidencePercent(value) {
  const number = Number(value);
  if (!Number.isFinite(number) || number <= 0) return null;
  return Math.round((number > 1 ? number : number * 100));
}

/**
 * Định dạng một số tiền Việt Nam đồng.
 *
 * @param {number|string} value Số tiền cần định dạng.
 * @returns {string} Số tiền có dấu phân cách hoặc `Chưa rõ`.
 */
function formatVnd(value) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? `${Math.round(number).toLocaleString("vi-VN")} đ` : "Chưa rõ";
}

/**
 * Chuẩn hóa số điện thoại thành nhóm 4-3-3 chữ số để dễ đọc.
 *
 * @param {string|number} value Số điện thoại gốc.
 * @returns {string} Số điện thoại đã định dạng.
 */
function formatPhone(value) {
  const digits = String(value ?? "").replace(/\D/g, "");
  if (digits.length === 10) return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
  return String(value ?? "").trim() || "Chưa rõ";
}

/**
 * Lấy tối đa 5 URL ảnh duy nhất từ các tệp đính kèm của bài đăng.
 *
 * Chỉ giữ URL HTTP/HTTPS và loại ảnh trùng trước khi đưa vào carousel
 * trong popup.
 *
 * @param {object} post Bài đăng có dữ liệu thô trong `raw.attachments`.
 * @returns {string[]} Danh sách URL ảnh hợp lệ.
 */
function popupImages(post) {
  const attachments = Array.isArray(post?.raw?.attachments) ? post.raw.attachments : [];
  return attachments
    .flatMap((attachment) => Array.isArray(attachment.images) ? attachment.images : [])
    .filter((url) => typeof url === "string" && /^https?:\/\//i.test(url))
    .filter((url, index, all) => all.indexOf(url) === index)
    .slice(0, 5);
}

/**
 * Cập nhật ảnh đang hiển thị trong carousel của popup.
 *
 * Chỉ số ảnh được tính vòng tròn để nút trước/tiếp theo luôn hoạt động:
 * đi lùi từ ảnh đầu sẽ quay về ảnh cuối và ngược lại.
 *
 * @param {HTMLElement} gallery Khối carousel cần cập nhật.
 * @param {number} nextIndex Chỉ số ảnh mong muốn.
 * @param {string[]} images Danh sách URL ảnh.
 * @returns {void}
 */
function updatePopupGallery(gallery, nextIndex, images) {
  if (!gallery || !images?.length) return;
  const index = (nextIndex + images.length) % images.length;
  const image = gallery.querySelector(".gis-popup-gallery-image");
  if (!image) return;
  gallery.dataset.galleryIndex = String(index);
  image.src = images[index];
  image.alt = `Ảnh phòng trọ ${index + 1}`;
  gallery.querySelector("[data-gallery-current]")?.replaceChildren(String(index + 1));
}

/**
 * Đổi mã tiện ích lưu trong dữ liệu thành nhãn tiếng Việt.
 *
 * @param {string} value Mã tiện ích, ví dụ `washing_machine`.
 * @returns {string} Tên tiện ích dùng trong popup.
 */
function amenityLabel(value) {
  const labels = {
    furnished: "Nội thất",
    parking: "Chỗ để xe",
    allowsPets: "Cho nuôi pet",
    elevator: "Thang máy",
    washing_machine: "Máy giặt",
    balcony: "Ban công",
    dryer: "Máy sấy",
    air_conditioner: "Điều hòa",
    kitchen: "Bếp riêng"
  };
  return labels[value] || String(value).replaceAll("_", " ");
}

/**
 * Tạo toàn bộ nội dung popup cho một phòng trọ.
 *
 * Hàm kết hợp dữ liệu thuộc tính, kết quả AI, tọa độ, ảnh và các phép tính
 * không gian để hiển thị:
 * - giá, địa chỉ, diện tích và tiện ích;
 * - khoảng cách tới trường;
 * - trạng thái gần trạm xe buýt;
 * - confidence AI/GPS;
 * - carousel ảnh và liên kết bài Facebook gốc.
 *
 * @param {object} room Feature phòng trọ đã được chuẩn hóa.
 * @param {number} schoolDistance Khoảng cách tới trường, đơn vị kilômét.
 * @returns {string} Mã HTML của popup.
 */
function popupContent(room, schoolDistance) {
  const p = room.properties;
  const point = [room.geometry.coordinates[1], room.geometry.coordinates[0]];
  const nearBus = pointWithinAnyBuffer(proj4, point, BUS_STOPS.map((stop) => stop.point), BUS_BUFFER_METERS);
  const category = p.category || "Cho thuê phòng";
  const summary = p.summary || p.originalText || p.name || "Chưa có mô tả";
  const area = Number(p.area) > 0 ? `${p.area} m²` : "Chưa rõ";
  const aiConfidence = confidencePercent(p.aiConfidence);
  const geoConfidence = confidencePercent(p.geoConfidence);
  const images = popupImages(p.post);
  const firstImage = images[0];
  const phone = p.contactPhones?.[0] ? formatPhone(p.contactPhones[0]) : null;
  const moveInDate = p.moveInDate || p.post?.processing?.result?.extraction?.moveInDate || "Chưa rõ";
  const amenities = [
    ...Object.entries(p.attributes || {}).filter(([, enabled]) => enabled).map(([key]) => amenityLabel(key)),
    ...(Array.isArray(p.amenities) ? p.amenities.map(amenityLabel) : [])
  ].filter((value, index, all) => value && all.indexOf(value) === index).slice(0, 6);
  const detailItems = [
    ["Diện tích", area, popupIcon('<path d="M4 20 20 4M7 4H4v3m13 13h3v-3"/>')],
    ["Nội thất", p.attributes?.furnished ? "Đầy đủ" : "Chưa rõ", popupIcon('<rect x="4" y="10" width="16" height="7" rx="1"/><path d="M6 10V7h4v3m4 0V7h4v3M4 17v3m16-3v3"/>')],
    ["Chỗ để xe", p.attributes?.parking ? "Có" : "Chưa rõ", popupIcon('<path d="M5 17V8l2-3h10l2 3v9M5 12h14M8 18h.01M16 18h.01"/>')],
    ["Cách trường", Number.isFinite(schoolDistance) ? `${schoolDistance.toFixed(1)} km` : "Chưa rõ", popupIcons.route]
  ];
  const imageContent = firstImage
    ? `<img class="gis-popup-gallery-image" src="${escapeHtml(firstImage)}" alt="Ảnh phòng trọ 1" loading="lazy" referrerpolicy="no-referrer" onerror="this.closest('.gis-popup-media').classList.add('is-empty')">`
    : `<div class="gis-popup-image-empty">${popupIcons.image}<span>Chưa có ảnh</span></div>`;
  const galleryData = encodeURIComponent(JSON.stringify(images));
  const originalUrl = p.sourceUrl || p.post?.url || "#";
  const statusLabel = roomStatusLabel(p.status);
  const busLabel = nearBus ? "Gần trạm xe buýt · 300 m" : null;
  return `
    <article class="gis-popup-card">
      <div class="gis-popup-media gis-popup-gallery" data-gallery-images="${galleryData}" data-gallery-index="0">
        ${imageContent}
        <div class="gis-popup-media-overlay">
          <span class="gis-popup-status ${p.status}">${escapeHtml(statusLabel)}</span>
        </div>
        ${images.length > 1 ? `<span class="gis-popup-image-count"><b data-gallery-current>1</b>/${images.length} ${popupIcons.image}</span>` : ""}
        ${images.length > 1 ? `<button class="gis-gallery-nav gis-gallery-prev" type="button" data-gallery-direction="-1" aria-label="Ảnh trước">${popupIcon('<path d="m14.5 5-7 7 7 7"/>')}</button><button class="gis-gallery-nav gis-gallery-next" type="button" data-gallery-direction="1" aria-label="Ảnh tiếp theo">${popupIcon('<path d="m9.5 5 7 7-7 7"/>')}</button>` : ""}
        <button class="gis-popup-close" type="button" aria-label="Đóng thông tin phòng">${popupIcons.close}</button>
      </div>
      <div class="gis-popup-body">
        <div class="gis-popup-price-row">
          <span class="gis-popup-category">${escapeHtml(category)}</span>
          <strong>${escapeHtml(roomPriceLabel(p.price))}<small>/ tháng</small></strong>
        </div>
        <div class="gis-popup-address">${popupIcons.pin}<span>${escapeHtml(p.address || "Chưa có địa chỉ")}</span></div>
        <div class="gis-popup-summary"><span class="gis-popup-summary-icon">${popupIcons.spark}</span><p>${escapeHtml(summary).slice(0, 220)}${String(summary).length > 220 ? "…" : ""}</p></div>
        <div class="gis-popup-details">
          ${detailItems.map(([label, value, icon]) => `<div class="gis-popup-detail"><span>${icon}</span><small>${label}</small><strong>${escapeHtml(value)}</strong></div>`).join("")}
        </div>
        ${amenities.length ? `<div class="gis-popup-chips">${amenities.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>` : ""}
        <div class="gis-popup-extra">
          ${p.depositVnd > 0 ? `<span><b>Cọc</b>${escapeHtml(formatVnd(p.depositVnd))}</span>` : ""}
          ${moveInDate !== "Chưa rõ" ? `<span><b>Nhận phòng</b>${escapeHtml(moveInDate)}</span>` : ""}
          ${phone ? `<span>${popupIcons.phone}<b>${escapeHtml(phone)}</b></span>` : ""}
          ${busLabel ? `<span>${popupIcons.route}<b>${escapeHtml(busLabel)}</b></span>` : ""}
        </div>
        <div class="gis-popup-confidence">
          <span>AI <b>${aiConfidence !== null ? `${aiConfidence}%` : "Chưa rõ"}</b></span>
          <span>GPS <b>${geoConfidence !== null ? `${geoConfidence}%` : "Chưa rõ"}</b></span>
        </div>
      </div>
      <div class="gis-popup-actions">
        <a href="${escapeHtml(originalUrl)}" target="_blank" rel="noopener noreferrer">${popupIcon('<path d="M14 5h5v5M19 5l-8 8"/><path d="M19 13v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4"/>')}<span>Mở bài gốc</span></a>
        <a href="${googleMapsDirectionsUrl(point)}" target="_blank" rel="noopener noreferrer">${popupIcons.route}<span>Chỉ đường</span></a>
      </div>
    </article>
  `;
}

/**
 * Chọn một phòng và đồng bộ trạng thái giữa danh sách và bản đồ.
 *
 * Marker đang chọn được đổi icon, thẻ danh sách được tô nổi bật. Nếu `pan`
 * là `true`, bản đồ sẽ di chuyển tới marker và mở popup của marker đó.
 *
 * @param {string} id Mã phòng cần chọn.
 * @param {boolean} pan Có di chuyển bản đồ và mở popup hay không.
 * @returns {void}
 */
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
  if (pan) {
    map.setView(marker.getLatLng(), Math.max(map.getZoom(), 15), { animate: true });
    marker.openPopup();
  }
}

/**
 * Tính khoảng cách đường thẳng từ phòng tới trường.
 *
 * Hàm dùng hệ UTM EPSG:32648 thông qua `distanceKm`, nên kết quả là
 * kilômét theo mặt phẳng chiếu, không phải quãng đường đi bộ.
 *
 * @param {object} room Feature phòng trọ.
 * @returns {number} Khoảng cách tới trường, đơn vị kilômét.
 */
function roomDistanceKm(room) {
  return distanceKm(proj4, roomPoint(room), SCHOOL);
}

/**
 * Tính các nhóm giá và cập nhật biểu đồ cột trên giao diện.
 *
 * Dữ liệu biểu đồ được tính lại từ danh sách đã lọc, vì vậy biểu đồ phản ánh
 * đúng kết quả hiện tại chứ không phải toàn bộ dữ liệu ban đầu.
 *
 * @param {Array<object>} visible Danh sách phòng đang hiển thị.
 * @returns {void}
 */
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

/**
 * Vẽ panel so sánh các phòng người dùng đã chọn.
 *
 * Panel giới hạn tối đa ba phòng và cung cấp thao tác bỏ chọn từng phòng,
 * xóa toàn bộ lựa chọn hoặc mở bảng so sánh chi tiết.
 *
 * @returns {void}
 */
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

/**
 * Mở hộp thoại so sánh các phòng đã chọn theo các tiêu chí GIS và thuộc tính.
 *
 * Các tiêu chí gồm giá, diện tích, khoảng cách tới trường, trạng thái,
 * khoảng cách tới trạm xe buýt và địa chỉ.
 *
 * @param {Array<object>} selected Danh sách từ hai đến ba phòng.
 * @returns {void}
 */
function openComparison(selected) {
  if (selected.length < 2) return;
  const rows = [
    ["Giá thuê", (room) => `${roomPriceLabel(room.properties.price)} / tháng`],
    ["Diện tích", (room) => `${room.properties.area} m²`],
    ["Cách trường", (room) => `${roomDistanceKm(room).toFixed(2)} km`],
    ["Tình trạng", (room) => roomStatusLabel(room.properties.status)],
    ["Gần trạm mẫu ≤ 300 m", (room) => pointWithinAnyBuffer(proj4, roomPoint(room), BUS_STOPS.map((stop) => stop.point), BUS_BUFFER_METERS) ? "Có" : "Không"]
  ];
  $("#compare-table-wrap").innerHTML = `<table class="compare-table"><thead><tr><th>Tiêu chí</th>${selected.map((room) => `<th>${room.properties.id}<small>${room.properties.name}</small></th>`).join("")}</tr></thead><tbody>${rows.map(([label, value]) => `<tr><th>${label}</th>${selected.map((room) => `<td>${value(room)}</td>`).join("")}</tr>`).join("")}<tr><th>Địa chỉ mẫu</th>${selected.map((room) => `<td>${room.properties.address}</td>`).join("")}</tr></tbody></table>`;
  $("#compare-dialog").showModal();
}

/**
 * Chạy lại toàn bộ pipeline lọc và hiển thị của WebGIS.
 *
 * Pipeline gồm:
 * 1. Đọc trạng thái các bộ lọc trên giao diện.
 * 2. Lọc thuộc tính và không gian bằng `filterRooms`.
 * 3. Sắp xếp kết quả theo tiêu chí người dùng chọn.
 * 4. Cập nhật thống kê, danh sách phòng và marker Leaflet.
 * 5. Cập nhật heatmap và panel so sánh.
 *
 * Đây là hàm trung tâm được gọi mỗi khi người dùng thay đổi một bộ lọc.
 *
 * @returns {void}
 */
function render() {
  const priceRange = parsePriceRange($("#price-filter").value);
  const minArea = Number($("#area-filter").value);
  const status = $("#status-filter").value;
  const category = $("#category-filter").value;
  const selectedAttributes = [...document.querySelectorAll("[data-attribute-filter]:checked")]
    .map((input) => input.value);
  const radiusValue = $("#radius-filter").value;
  const radiusKm = radiusValue === "all" ? "all" : Number(radiusValue);
  const query = $("#search").value.trim().toLocaleLowerCase("vi");
  const spatiallyVisible = filterRooms({
    rooms,
    priceRange,
    minArea,
    status,
    category,
    selectedAttributes,
    query,
    busEnabled,
    wardEnabled,
    wardRing,
    radiusKm,
    school: SCHOOL,
    busStops: BUS_STOPS.map((stop) => stop.point),
    busRadiusMeters: BUS_BUFFER_METERS,
    distanceMeters: (a, b) => distanceMeters(proj4, a, b),
    pointWithinBuffer: (point, center, radius) => pointWithinBuffer(proj4, point, center, radius),
    pointWithinAnyBuffer: (point, centers, radius) => pointWithinAnyBuffer(proj4, point, centers, radius),
    pointInPolygon: (point, ring) => pointInPolygon(proj4, point, ring)
  });
  const visible = sortRooms(spatiallyVisible, $("#sort-filter").value, roomDistanceKm);
  $("#result-count").textContent = `${visible.length} phòng`;
  const medianPrice = median(visible.map((room) => room.properties.price));
  const medianDistance = median(visible.map((room) => {
    const [lng, lat] = room.geometry.coordinates;
    return distanceKm(proj4, [lat, lng], SCHOOL);
  }));
  const busNearbyCount = visible.filter((room) => (
    pointWithinAnyBuffer(proj4, roomPoint(room), BUS_STOPS.map((stop) => stop.point), BUS_BUFFER_METERS)
  )).length;
  $("#metric-count").textContent = String(visible.length);
  $("#metric-price").textContent = medianPrice === null ? "—" : `${fmtPrice(medianPrice)}`;
  $("#metric-distance").textContent = medianDistance === null ? "—" : `${medianDistance.toFixed(2)} km`;
  $("#metric-bus").textContent = String(busNearbyCount);
  updatePriceChart(visible);

  roomLayer.clearLayers(); markers = new Map(); selectedRoomId = null;
  for (const room of visible) {
    const p = room.properties;
    const point = [room.geometry.coordinates[1], room.geometry.coordinates[0]];
    const marker = L.marker(point, { icon: roomIcon(room), keyboard: true, title: `${p.name} · ${roomPriceLabel(p.price)} · ${roomStatusLabel(p.status)}` }).bindPopup(popupContent(room, distanceKm(proj4, point, SCHOOL)));
    marker.on("click", () => selectRoom(p.id, false));
    marker.addTo(roomLayer); markers.set(p.id, marker);
  }
  roomLayer.addTo(map);
  $("#listing-list").innerHTML = visible.length ? visible.map((room) => {
    const p = room.properties;
    const point = [room.geometry.coordinates[1], room.geometry.coordinates[0]];
    const distance = distanceKm(proj4, point, SCHOOL);
    const isCompared = compareIds.has(p.id);
    const compareDisabled = compareIds.size >= 3 && !isCompared;
    return `<article class="listing-card" data-id="${p.id}" tabindex="0"><div class="listing-top"><span class="listing-name">${p.name}</span><span class="status ${p.status}">${roomStatusLabel(p.status)}</span></div><div class="listing-address"><a class="address-link" href="${googleMapsPlaceUrl(point)}" target="_blank" rel="noopener noreferrer" title="Mở vị trí này trong Google Maps">${p.address} ↗</a></div><div class="listing-bottom"><span class="listing-price">${roomPriceLabel(p.price)} <small>/ tháng</small></span><span class="listing-meta"><span>${p.area > 0 ? `${p.area} m²` : "Chưa rõ diện tích"}</span><span>${distance.toFixed(1)} km</span></span></div><button class="compare-toggle ${isCompared ? "is-compared" : ""}" type="button" data-compare-id="${p.id}" aria-pressed="${isCompared}" ${compareDisabled ? "disabled" : ""}>${isCompared ? "Đã chọn so sánh" : "+ So sánh"}</button></article>`;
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
  visibleRooms = visible;
  updateHeatmap(visibleRooms);
}

/**
 * Cập nhật lớp heatmap dựa trên danh sách phòng đang hiển thị.
 *
 * Lớp heatmap cũ luôn được gỡ trước khi tạo lớp mới để không bị chồng
 * nhiều lớp sau mỗi lần lọc. Chỉ các phòng còn trống và giá không quá
 * ngưỡng mặc định mới được đưa vào heatmap.
 *
 * @param {Array<object>} sourceRooms Danh sách phòng làm nguồn heatmap.
 * @returns {void}
 */
function updateHeatmap(sourceRooms = visibleRooms) {
  if (heatLayer) map.removeLayer(heatLayer);
  if (!heatEnabled || !sourceRooms.length) return;
  const cheapPoints = cheapRoomHeatPoints(sourceRooms);
  heatLayer = L.heatLayer(cheapPoints, { radius: 42, blur: 22, minOpacity: .42, maxZoom: 17, max: 1, gradient: { .15: "#466e9b", .4: "#50a99c", .65: "#f1cf68", 1: "#e15c37" } }).addTo(map);
}

/**
 * Vẽ hoặc xóa lớp phân tích gần trạm xe buýt.
 *
 * Khi bật, hàm tạo marker cho từng trạm và vòng tròn bán kính 300 m.
 * Điều kiện lọc thực tế dùng cùng danh sách trạm và bán kính trong
 * `filterRooms`, nên phần hiển thị và phần truy vấn dùng chung một logic.
 *
 * @returns {void}
 */
function updateBusAnalysis() {
  busLayer.clearLayers();
  busRadiusLayers.forEach((layer) => map.removeLayer(layer)); busRadiusLayers = [];
  if (!busEnabled) return;
  const stopIcon = L.divIcon({ className: "custom-pin", html: '<div class="bus-marker">↗</div>', iconSize: [25, 25], iconAnchor: [12, 12] });
  BUS_STOPS.forEach((stop) => {
    L.marker(stop.point, { icon: stopIcon, zIndexOffset: 300 }).bindPopup(`<div class="popup-title">${stop.name}</div><div class="popup-address">Trạm xe buýt minh họa</div>`).addTo(busLayer);
    const circle = L.circle(stop.point, { radius: BUS_BUFFER_METERS, color: "#b86119", weight: 2, opacity: .9, fillColor: "#e69746", fillOpacity: .14, interactive: false });
    circle.addTo(map); busRadiusLayers.push(circle);
  });
  busLayer.addTo(map);
}

/**
 * Vẽ vùng đệm quanh Trường Đại học Điện lực theo bán kính đã chọn.
 *
 * Bán kính trên giao diện tính theo kilômét. Hàm đổi sang mét, tạo vòng
 * polygon trong hệ UTM rồi chuyển ngược về EPSG:4326 để Leaflet hiển thị.
 * Khi chọn `Không giới hạn`, lớp buffer được xóa khỏi bản đồ.
 *
 * @returns {void}
 */
function updateSchoolBuffer() {
  circleLayer.clearLayers();
  radiusCircle = null;
  if ($("#radius-filter").value === "all") return;

  const radius = Number($("#radius-filter").value) * 1000;
  const ring = createBufferRing(proj4, SCHOOL, radius);
  radiusCircle = L.geoJSON({ type: "Feature", properties: { analysis: "buffer", radius_m: radius, crs: "EPSG:32648" }, geometry: { type: "Polygon", coordinates: [ring] } }, { style: { color: "#397fdf", weight: 2, opacity: .9, fillColor: "#62a7ee", fillOpacity: .035 }, interactive: false }).addTo(circleLayer);
}

$("#category-filter").addEventListener("change", render);
$("#price-filter").addEventListener("change", render);
$("#area-filter").addEventListener("change", render);
$("#status-filter").addEventListener("change", render);
$("#sort-filter").addEventListener("change", render);
$("#radius-filter").addEventListener("change", () => { updateSchoolBuffer(); render(); });
$("#search").addEventListener("input", render);
document.querySelectorAll("[data-attribute-filter]").forEach((input) => {
  input.addEventListener("change", render);
});
$("#bus-toggle").addEventListener("click", (event) => { busEnabled = !busEnabled; event.currentTarget.classList.toggle("active", busEnabled); event.currentTarget.setAttribute("aria-pressed", String(busEnabled)); updateBusAnalysis(); render(); });
$("#heat-toggle").addEventListener("click", (event) => { heatEnabled = !heatEnabled; event.currentTarget.setAttribute("aria-pressed", String(heatEnabled)); updateHeatmap(visibleRooms); });
$("#school-focus").addEventListener("click", () => {
  if (radiusCircle) map.fitBounds(radiusCircle.getBounds(), { padding: [35, 35] });
  else map.setView(SCHOOL, 14);
});
$("#show-polygon").addEventListener("change", (event) => { if (geometryLayers.ward) event.target.checked ? geometryLayers.ward.addTo(map) : map.removeLayer(geometryLayers.ward); });
$("#show-lines").addEventListener("change", (event) => { if (geometryLayers.route) event.target.checked ? geometryLayers.route.addTo(map) : map.removeLayer(geometryLayers.route); });
$("#ward-query").addEventListener("change", (event) => { wardEnabled = event.target.checked; render(); });
/**
 * Thiết lập nút đóng/mở một panel của giao diện.
 *
 * Sau khi thay đổi kích thước panel, Leaflet cần `invalidateSize` để tính
 * lại kích thước bản đồ và tránh hiện tượng bản đồ bị lệch hoặc còn vùng
 * trắng. Hàm này gom toàn bộ thao tác đóng/mở và đồng bộ trạng thái ARIA.
 *
 * @param {string} buttonSelector Selector của nút điều khiển.
 * @param {string} paneSelector Selector của panel.
 * @param {string} collapsedClass Lớp CSS thay đổi bố cục chính.
 * @param {string} label Tên panel dùng cho tooltip và aria-label.
 * @param {boolean} defaultCollapsed Trạng thái đóng mặc định.
 * @returns {void}
 */
function setupPanelToggle(buttonSelector, paneSelector, collapsedClass, label, defaultCollapsed = false) {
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
  pane.classList.toggle("is-collapsed", defaultCollapsed);
  layout.classList.toggle(collapsedClass, defaultCollapsed);
  sync(defaultCollapsed);
}
setupPanelToggle("#toggle-results", ".results-pane", "results-collapsed", "danh sách phòng", true);
setupPanelToggle("#toggle-filters", ".filter-pane", "filters-collapsed", "bộ lọc");
$("#reset").addEventListener("click", () => {
  $("#search").value = "";
  $("#category-filter").value = "all";
  $("#price-filter").value = "all";
  $("#area-filter").value = 0;
  $("#status-filter").value = "all";
  $("#radius-filter").value = "all";
  $("#sort-filter").value = "price-asc";
  document.querySelectorAll("[data-attribute-filter]").forEach((input) => { input.checked = false; });
  ["#category-filter", "#price-filter", "#area-filter", "#status-filter", "#radius-filter", "#sort-filter"]
    .forEach((selector) => $(selector).dispatchEvent(new Event("change", { bubbles: true })));
  busEnabled = false;
  wardEnabled = false;
  heatEnabled = false;
  compareIds.clear();
  $("#bus-toggle").classList.remove("active");
  $("#bus-toggle").setAttribute("aria-pressed", "false");
  $("#ward-query").checked = false;
  $("#heat-toggle").setAttribute("aria-pressed", "false");
  updateBusAnalysis();
  updateSchoolBuffer();
  render();
});
$("#compare-close").addEventListener("click", () => $("#compare-dialog").close());
$("#compare-dialog").addEventListener("click", (event) => { if (event.target === $("#compare-dialog")) $("#compare-dialog").close(); });
document.addEventListener("keydown", (event) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); $("#search").focus(); } if (event.key === "Escape") { $("#search").value = ""; render(); $("#search").blur(); } });

const isLocalPreviewHost = ["localhost", "127.0.0.1", "192.168.102.10"].includes(window.location.hostname);
const defaultGisApiBase = isLocalPreviewHost
  ? "http://103.82.135.20"
  : "";
const GIS_API_BASE = (
  window.FB_GIS_API_BASE ||
  localStorage.getItem("fb-gis-api-base") ||
  defaultGisApiBase
).replace(/\/$/, "");

/**
 * Lấy phần kết quả trích xuất từ một bài đăng.
 *
 * Backend có hai vị trí tương thích cho kết quả extraction, nên frontend
 * thử vị trí mới trước rồi fallback về vị trí cũ.
 *
 * @param {object} post Bài đăng trả về từ backend.
 * @returns {object} Đối tượng extraction hoặc object rỗng.
 */
const extractionFromPost = (post) => post.processing?.result?.extraction || post.processing?.extraction || {};

/**
 * Lấy số dương đầu tiên trong danh sách giá trị ứng viên.
 *
 * Dùng khi dữ liệu AI có thể trả cùng một trường ở nhiều dạng hoặc nhiều
 * vị trí khác nhau. Giá trị 0 và giá trị không phải số được bỏ qua.
 *
 * @param {...(number|string)} values Các giá trị cần thử.
 * @returns {number} Số dương đầu tiên hoặc 0 nếu không có.
 */
const numberFrom = (...values) => {
  for (const value of values) {
    const number = Number(value);
    if (Number.isFinite(number) && number > 0) return number;
  }
  return 0;
};

/**
 * Đổi mã category của backend thành nhãn tiếng Việt hiển thị trên bản đồ.
 *
 * @param {object} post Bài đăng có `processing.category`.
 * @returns {string} Nhãn loại tin.
 */
const categoryFromPost = (post) => ({
  rental_offer: "Cho thuê phòng",
  rental_request: "Tìm phòng",
  apartment_rental: "Cho thuê căn hộ",
  whole_house_rental: "Cho thuê nhà",
  roommate: "Ở ghép",
  sublet: "Nhượng phòng",
  shared_room: "Ở ghép",
  room_transfer: "Nhượng phòng"
}[post.processing?.category] || "Cho thuê phòng");

/**
 * Chuẩn hóa mã category để bộ lọc so sánh ổn định.
 *
 * Một số mã cũ như `shared_room` và `room_transfer` được đưa về mã chung
 * `roommate` và `sublet`.
 *
 * @param {object} post Bài đăng có `processing.category`.
 * @returns {string} Mã category chuẩn hóa.
 */
const categoryKeyFromPost = (post) => ({
  shared_room: "roommate",
  room_transfer: "sublet"
}[post.processing?.category] || post.processing?.category || "rental_offer");

/**
 * Chuyển danh sách bài đăng từ API thành FeatureCollection kiểu GeoJSON.
 *
 * Đây là cầu nối giữa backend và phần GIS frontend:
 * - đọc extraction và geocoding;
 * - lấy latitude/longitude làm Point;
 * - đổi giá về triệu đồng để lọc trên giao diện;
 * - gom các thuộc tính như diện tích, tiền cọc, tiện ích, số điện thoại;
 * - loại bỏ bài không có tọa độ hợp lệ.
 *
 * Frontend chỉ đưa các Feature có đủ tọa độ số vào bản đồ, vì marker không
 * thể vẽ đúng nếu thiếu latitude hoặc longitude.
 *
 * @param {Array<object>} posts Danh sách bài đăng từ endpoint GIS.
 * @returns {Array<object>} Danh sách GeoJSON Feature phòng trọ.
 */
function mapApiPostsToRooms(posts) {
  return posts.map((post) => {
    const extraction = extractionFromPost(post);
    const geo = post.processing?.geocoding || {};
    const latitude = Number(geo.latitude);
    const longitude = Number(geo.longitude);
    const price = numberFrom(extraction.price?.minVnd, extraction.price?.maxVnd);
    const area = numberFrom(extraction.areaSqm, extraction.area?.value, extraction.area?.sqm, extraction.area?.raw);
    const address = extraction.address?.normalized || extraction.address?.raw || geo.displayName || "Chưa có địa chỉ";
    const name = extraction.summary || post.group?.name || "Tin phòng trọ";
    const amenities = Array.isArray(extraction.amenities) ? extraction.amenities : [];
    const amenityText = amenities.join(" ").toLocaleLowerCase("vi");
    const availability = extraction.availability;
    const status = availability === "available"
      ? "available"
      : availability === "occupied"
        ? "occupied"
        : "unknown";
    return {
      type: "Feature",
      geometry: { type: "Point", coordinates: [longitude, latitude] },
      properties: {
        id: String(post.postId || post.rawPostId),
        name: String(name).replace(/\s+/g, " ").trim(),
        address,
        price: price / 1000000,
        area,
        status,
        categoryKey: categoryKeyFromPost(post),
        sourceUrl: post.url,
        category: categoryFromPost(post),
        aiConfidence: Number(post.processing?.confidence || 0),
        geoConfidence: Number(geo.confidence || 0),
        depositVnd: numberFrom(extraction.depositVnd),
        contactPhones: Array.isArray(extraction.contactPhones) ? extraction.contactPhones : [],
        attributes: {
          furnished: Boolean(extraction.furnished),
          allowsPets: Boolean(extraction.allowsPets),
          parking: Boolean(extraction.parking),
          elevator: Boolean(extraction.elevator),
          washing_machine: /máy giặt|washing.?machine/i.test(amenityText),
          balcony: /ban công|balcony/i.test(amenityText)
        },
        amenities,
        summary: extraction.summary || post.text || "",
        originalText: post.text || "",
        post
      }
    };
}).filter((feature) => (
    Number.isFinite(feature.geometry.coordinates[0]) &&
    Number.isFinite(feature.geometry.coordinates[1])
));
}

/**
 * Tải dữ liệu phòng từ backend và fallback về GeoJSON cục bộ khi cần.
 *
 * Backend là nguồn chính với endpoint `/api/v1/gis/posts?limit=all`.
 * Nếu API lỗi, không truy cập được hoặc chưa có bài đủ tọa độ, frontend
 * dùng `data/rooms.geojson` để bản demo vẫn có dữ liệu hiển thị.
 *
 * @returns {Promise<object>} FeatureCollection kèm nguồn `api` hoặc `fallback`.
 */
async function loadRooms() {
  try {
    const response = await fetch(`${GIS_API_BASE}/api/v1/gis/posts?limit=all&_=${Date.now()}`, {
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
    if (!response.ok) throw new Error(`GIS API HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data.posts)) throw new Error("GIS API không trả về danh sách posts hợp lệ.");
    const features = mapApiPostsToRooms(data.posts);
    if (!features.length) throw new Error("GIS API chưa có bài viết đủ điều kiện tọa độ.");
    console.info("[WebGIS] Đã tải dữ liệu live từ Backend GIS:", {
      endpoint: `${GIS_API_BASE}/api/v1/gis/posts`,
      apiCount: data.count ?? data.posts.length,
      mappedCount: features.length,
      enforcedFilters: data.enforcedFilters ?? null
    });
    return { type: "FeatureCollection", features, source: "api" };
  } catch (apiError) {
    console.warn("[WebGIS] Không gọi được GIS API, dùng GeoJSON dự phòng:", apiError);
    const fallback = await fetch("data/rooms.geojson?v=20261221-epu");
    if (!fallback.ok) throw new Error(`GeoJSON HTTP ${fallback.status}`);
    const fallbackData = await fallback.json();
    return {
      ...fallbackData,
      source: "fallback",
      features: fallbackData.features.map((feature) => ({
        ...feature,
        properties: {
          ...feature.properties,
          categoryKey: feature.properties.categoryKey || "rental_offer",
          contactPhones: feature.properties.contactPhones || [],
          depositVnd: Number(feature.properties.depositVnd || 0),
          attributes: feature.properties.attributes || {}
        }
      }))
    };
  }
}

loadRooms().then((data) => {
  if (data.type !== "FeatureCollection" || !Array.isArray(data.features)) throw new Error("GeoJSON không có dạng FeatureCollection hợp lệ.");
  rooms = data.features.filter((feature) => feature.geometry?.type === "Point" && Array.isArray(feature.geometry.coordinates) && feature.properties?.id);
  const liveSource = data.source === "api";
  document.querySelector(".topbar-right span:nth-of-type(2)")?.replaceChildren(document.createTextNode(liveSource ? "DỮ LIỆU LIVE · BACKEND GIS" : "DỮ LIỆU DỰ PHÒNG · GEOJSON"));
  document.querySelector(".compare-note")?.replaceChildren(document.createTextNode(liveSource ? "Kết quả lấy từ /api/v1/gis/posts; GeoJSON cũ chỉ dùng khi backend không truy cập được." : "Backend chưa truy cập được, đang hiển thị GeoJSON dự phòng."));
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
  render();
}).catch((error) => console.error("Không thể tải các lớp đường/vùng:", error));
