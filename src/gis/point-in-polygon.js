import { toUtm } from "./coordinate-transform.js";

/**
 * Kiểm tra một điểm có nằm trong polygon hay không bằng thuật toán ray-casting.
 *
 * Hàm hỗ trợ ba dạng dữ liệu:
 * - Một vòng polygon đơn: mảng các đỉnh.
 * - Polygon có lỗ: phần tử đầu là vòng ngoài, các phần tử sau là lỗ.
 * - MultiPolygon: mảng nhiều polygon.
 *
 * Điểm đầu vào dùng dạng [vĩ độ, kinh độ]. Các đỉnh trong GeoJSON dùng
 * [kinh độ, vĩ độ], nên hàm đảo thứ tự khi chuyển từng đỉnh sang UTM.
 * Việc chuyển sang UTM giúp phép kiểm tra sử dụng cùng hệ tọa độ mét với
 * các phép đo khoảng cách và buffer trong dự án.
 *
 * @param {object} proj4 Đối tượng proj4 đã đăng ký hệ UTM của Hà Nội.
 * @param {[number, number]} point Điểm cần kiểm tra, dạng [vĩ độ, kinh độ].
 * @param {Array} ring Vòng polygon, polygon có lỗ hoặc danh sách polygon.
 * @returns {boolean} `true` nếu điểm nằm trong vùng polygon hợp lệ.
 */
export function pointInPolygon(proj4, point, ring) {
  // Không có polygon thì không thể kết luận điểm nằm trong vùng.
  if (!Array.isArray(ring) || !ring.length) return false;
  const first = ring[0];

  // Nếu phần tử đầu không phải một cặp số, dữ liệu đang là polygon lồng nhau.
  if (typeof first?.[0] !== "number") {
    if (typeof first?.[0]?.[0] === "number") {
      const outerRing = first;
      const insideOuter = pointInPolygon(proj4, point, outerRing);
      const insideHole = ring.slice(1).some((hole) => pointInPolygon(proj4, point, hole));
      return insideOuter && !insideHole;
    }
    return ring.some((candidate) => pointInPolygon(proj4, point, candidate));
  }

  // Chuyển điểm cần kiểm tra sang mặt phẳng UTM.
  const [x, y] = toUtm(proj4, point);
  let inside = false;

  // Mỗi cạnh polygon được xét cùng cạnh nối đỉnh cuối với đỉnh đầu.
  // Nếu tia ngang từ điểm sang phải cắt cạnh, trạng thái trong/ngoài đảo lại.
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
