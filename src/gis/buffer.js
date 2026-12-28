import { fromUtm, toUtm } from "./coordinate-transform.js";

/**
 * Kiểm tra một điểm có nằm trong bán kính cho trước quanh tâm hay không.
 *
 * Cả điểm cần kiểm tra và điểm tâm đều được chuyển sang UTM để bán kính
 * được tính bằng mét. Kết quả `true` nghĩa là khoảng cách đường thẳng
 * không vượt quá `radiusMeters`.
 *
 * @param {object} proj4 Đối tượng proj4 đã đăng ký hệ UTM của Hà Nội.
 * @param {[number, number]} point Điểm cần kiểm tra, dạng [vĩ độ, kinh độ].
 * @param {[number, number]} center Tâm vùng đệm, dạng [vĩ độ, kinh độ].
 * @param {number} radiusMeters Bán kính vùng đệm, đơn vị mét.
 * @returns {boolean} `true` nếu điểm nằm trong hoặc trên biên vùng đệm.
 */
export function pointWithinBuffer(proj4, point, center, radiusMeters) {
  const [px, py] = toUtm(proj4, point);
  const [cx, cy] = toUtm(proj4, center);
  return Math.hypot(px - cx, py - cy) <= radiusMeters;
}

/**
 * Kiểm tra một điểm có nằm trong ít nhất một vùng đệm hay không.
 *
 * Hàm dùng cho bài toán "phòng cách một trạm xe buýt không quá 300 m":
 * chỉ cần một trạm thỏa điều kiện là kết quả được giữ lại.
 *
 * @param {object} proj4 Đối tượng proj4 đã đăng ký hệ UTM của Hà Nội.
 * @param {[number, number]} point Điểm cần kiểm tra, dạng [vĩ độ, kinh độ].
 * @param {Array<[number, number]>} centers Danh sách tâm vùng đệm.
 * @param {number} radiusMeters Bán kính áp dụng chung cho mọi tâm, đơn vị mét.
 * @returns {boolean} `true` nếu điểm nằm trong một vùng đệm bất kỳ.
 */
export function pointWithinAnyBuffer(proj4, point, centers, radiusMeters) {
  return centers.some((center) => pointWithinBuffer(proj4, point, center, radiusMeters));
}

/**
 * Tạo polygon xấp xỉ hình tròn cho một vùng đệm theo đơn vị mét.
 *
 * Quy trình:
 * 1. Chuyển tâm sang UTM để thao tác trong hệ tọa độ mét.
 * 2. Duyệt các góc quanh tâm và tạo các đỉnh trên đường tròn.
 * 3. Chuyển từng đỉnh về EPSG:4326.
 * 4. Trả về vòng tọa độ theo dạng [kinh độ, vĩ độ] để đưa vào
 *    GeoJSON/Leaflet.
 *
 * `stepDegrees` càng nhỏ thì polygon càng tròn nhưng số đỉnh càng nhiều.
 *
 * @param {object} proj4 Đối tượng proj4 đã đăng ký hệ UTM của Hà Nội.
 * @param {[number, number]} center Tâm vùng đệm, dạng [vĩ độ, kinh độ].
 * @param {number} radiusMeters Bán kính vùng đệm, đơn vị mét.
 * @param {number} stepDegrees Góc tăng giữa hai đỉnh, mặc định 4 độ.
 * @returns {Array<[number, number]>} Vòng polygon dạng [kinh độ, vĩ độ].
 */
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
