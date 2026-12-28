/**
 * Chuyển các phòng giá rẻ còn trống thành dữ liệu đầu vào cho Leaflet.heat.
 *
 * Heatmap không hiển thị toàn bộ thông tin phòng mà cần các bộ ba:
 * `[vĩ độ, kinh độ, cường độ]`. Cường độ ở đây là chỉ số trực quan hóa:
 * phòng càng rẻ thì điểm càng mạnh. Đây không phải kết quả phân tích mật độ
 * thống kê, mà là lớp minh họa để người dùng nhìn nhanh vùng có nhiều phòng
 * giá thấp.
 *
 * @param {Array<object>} rooms Danh sách Feature phòng trọ.
 * @param {number} maxPrice Ngưỡng giá tối đa, đơn vị triệu đồng/tháng.
 * @returns {Array<[number, number, number]>} Các điểm heatmap dạng
 *   [vĩ độ, kinh độ, cường độ].
 */
export function cheapRoomHeatPoints(rooms, maxPrice = 3) {
  return rooms
    .filter(
      (room) =>
        room.properties.price > 0 &&
        room.properties.price <= maxPrice &&
        room.properties.status === "available"
    )
    .map((room) => {
      const [longitude, latitude] = room.geometry.coordinates;
      return [
        latitude,
        longitude,
        Math.max(0.25, (maxPrice + 0.2 - room.properties.price) / 2.2)
      ];
    });
}
