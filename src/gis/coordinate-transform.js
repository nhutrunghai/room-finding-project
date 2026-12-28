/**
 * Các hàm hỗ trợ hệ tọa độ được dùng chung cho toàn bộ phép tính GIS.
 *
 * Quy ước tọa độ trong dự án:
 * - GeoJSON lưu tọa độ theo dạng [kinh độ, vĩ độ].
 * - Leaflet và các hàm xử lý nội bộ nhận tọa độ theo dạng [vĩ độ, kinh độ].
 * - EPSG:4326 là hệ tọa độ địa lý dùng để hiển thị trên bản đồ.
 * - EPSG:32648 là WGS 84 / UTM Zone 48N, dùng đơn vị mét để đo khoảng cách
 *   và tạo vùng đệm quanh các đối tượng ở Hà Nội.
 */
export const WGS84 = "EPSG:4326";
export const HANOI_UTM = "EPSG:32648";

/**
 * Đăng ký định nghĩa hệ chiếu UTM Zone 48N cho thư viện proj4.
 *
 * Hàm này phải được gọi một lần trước khi dùng `toUtm`, `fromUtm` hoặc
 * các hàm tính khoảng cách. `proj4` được truyền từ thư viện bên ngoài để
 * module GIS không bị phụ thuộc cứng vào cách khởi tạo thư viện.
 *
 * @param {object} proj4 Đối tượng proj4 có hàm `defs`.
 * @returns {void}
 */
export function defineHanoiProjection(proj4) {
  proj4.defs(
    HANOI_UTM,
    "+proj=utm +zone=48 +datum=WGS84 +units=m +no_defs +type=crs"
  );
}

/**
 * Chuyển một điểm từ dạng tọa độ địa lý sang tọa độ mét.
 *
 * Đây là tên gọi dễ hiểu hơn cho `toUtm`, dùng khi code cần nhấn mạnh
 * rằng kết quả được dùng để đo khoảng cách hoặc xử lý buffer.
 *
 * @param {object} proj4 Đối tượng proj4 đã đăng ký EPSG:32648.
 * @param {[number, number]} latLng Điểm dạng [vĩ độ, kinh độ].
 * @returns {[number, number]} Điểm UTM dạng [x, y], đơn vị mét.
 */
export function toMetric(proj4, latLng) {
  return toUtm(proj4, latLng);
}

/**
 * Chuyển điểm từ EPSG:4326 sang EPSG:32648.
 *
 * Thư viện proj4 nhận cặp tọa độ theo thứ tự [kinh độ, vĩ độ], vì vậy
 * hàm phải đảo `latLng` từ [vĩ độ, kinh độ] trước khi truyền vào proj4.
 *
 * @param {object} proj4 Đối tượng proj4 đã đăng ký EPSG:32648.
 * @param {[number, number]} latLng Điểm dạng [vĩ độ, kinh độ].
 * @returns {[number, number]} Điểm UTM dạng [x, y], đơn vị mét.
 */
export function toUtm(proj4, latLng) {
  return proj4(WGS84, HANOI_UTM, [latLng[1], latLng[0]]);
}

/**
 * Chuyển một điểm từ EPSG:32648 trở lại EPSG:4326.
 *
 * Kết quả từ proj4 là [kinh độ, vĩ độ], nhưng các hàm hiển thị của
 * Leaflet trong dự án dùng [vĩ độ, kinh độ], nên hàm đảo lại thứ tự trước
 * khi trả về.
 *
 * @param {object} proj4 Đối tượng proj4 đã đăng ký EPSG:32648.
 * @param {number} x Hoành độ UTM, đơn vị mét.
 * @param {number} y Tung độ UTM, đơn vị mét.
 * @returns {[number, number]} Điểm dạng [vĩ độ, kinh độ].
 */
export function fromUtm(proj4, x, y) {
  const [longitude, latitude] = proj4(HANOI_UTM, WGS84, [x, y]);
  return [latitude, longitude];
}

/**
 * Tính khoảng cách đường thẳng giữa hai điểm trong mặt phẳng UTM.
 *
 * Hai điểm được chuyển sang hệ tọa độ có đơn vị mét, sau đó áp dụng
 * định lý Pythagore: căn bậc hai của tổng bình phương chênh lệch X và Y.
 * Đây là khoảng cách không gian, chưa phải khoảng cách đi theo đường bộ.
 *
 * @param {object} proj4 Đối tượng proj4 đã đăng ký EPSG:32648.
 * @param {[number, number]} a Điểm thứ nhất dạng [vĩ độ, kinh độ].
 * @param {[number, number]} b Điểm thứ hai dạng [vĩ độ, kinh độ].
 * @returns {number} Khoảng cách giữa hai điểm, đơn vị mét.
 */
export function distanceMeters(proj4, a, b) {
  const [ax, ay] = toUtm(proj4, a);
  const [bx, by] = toUtm(proj4, b);
  return Math.hypot(ax - bx, ay - by);
}

/**
 * Tính khoảng cách đường thẳng giữa hai điểm và đổi sang kilômét.
 *
 * @param {object} proj4 Đối tượng proj4 đã đăng ký EPSG:32648.
 * @param {[number, number]} a Điểm thứ nhất dạng [vĩ độ, kinh độ].
 * @param {[number, number]} b Điểm thứ hai dạng [vĩ độ, kinh độ].
 * @returns {number} Khoảng cách giữa hai điểm, đơn vị kilômét.
 */
export function distanceKm(proj4, a, b) {
  return distanceMeters(proj4, a, b) / 1000;
}
