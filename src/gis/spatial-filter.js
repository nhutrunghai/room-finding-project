/**
 * Đổi tọa độ hình học GeoJSON của một phòng sang dạng Leaflet dùng nội bộ.
 *
 * GeoJSON lưu `[kinh độ, vĩ độ]`, trong khi các hàm GIS của ứng dụng nhận
 * `[vĩ độ, kinh độ]`. Hàm này gom việc đổi thứ tự vào một chỗ để tránh
 * lặp lại và tránh nhầm tọa độ ở các bộ lọc khác nhau.
 *
 * @param {object} room Feature phòng trọ có `geometry.coordinates`.
 * @returns {[number, number]} Tọa độ dạng [vĩ độ, kinh độ].
 */
export function roomPoint(room) {
  const [longitude, latitude] = room.geometry.coordinates;
  return [latitude, longitude];
}

/**
 * Lọc danh sách phòng theo điều kiện thuộc tính và điều kiện không gian.
 *
 * Các điều kiện thuộc tính gồm giá, diện tích, trạng thái, loại tin,
 * tiện ích và từ khóa. Các điều kiện không gian gồm:
 * - nằm trong bán kính quanh trường;
 * - nằm trong một vùng đệm quanh trạm xe buýt;
 * - nằm trong polygon khi người dùng bật truy vấn theo vùng.
 *
 * Các điều kiện được kết hợp theo phép AND: phòng phải thỏa tất cả điều kiện
 * đang được bật mới xuất hiện trong kết quả. Khi người dùng không chọn một
 * bộ lọc, điều kiện tương ứng được xem là luôn đúng.
 *
 * @param {object} options Tập điều kiện lọc và các hàm GIS phụ trợ.
 * @param {Array<object>} options.rooms Danh sách Feature phòng trọ.
 * @param {{min: number|null, max: number|null}|null} options.priceRange Khoảng giá,
 *   đơn vị triệu đồng/tháng.
 * @param {number} options.minArea Diện tích tối thiểu, đơn vị mét vuông.
 * @param {string} options.status Trạng thái phòng cần lọc.
 * @param {string} options.category Loại tin cần lọc.
 * @param {string[]} options.selectedAttributes Các thuộc tính bắt buộc phải có.
 * @param {string} options.query Từ khóa tìm trong tên, địa chỉ hoặc mã phòng.
 * @param {boolean} options.busEnabled Có bật điều kiện gần trạm xe buýt hay không.
 * @param {boolean} options.wardEnabled Có bật điều kiện nằm trong polygon hay không.
 * @param {Array|null} options.wardRing Vòng polygon khu vực nghiên cứu.
 * @param {number|string} options.radiusKm Bán kính quanh trường hoặc `"all"`.
 * @param {[number, number]} options.school Tọa độ trường dạng [vĩ độ, kinh độ].
 * @param {Array<[number, number]>} options.busStops Tọa độ các trạm xe buýt.
 * @param {number} options.busRadiusMeters Bán kính quanh trạm, đơn vị mét.
 * @param {Function} options.pointWithinBuffer Hàm kiểm tra điểm trong buffer.
 * @param {Function} options.pointWithinAnyBuffer Hàm kiểm tra nhiều buffer.
 * @param {Function} options.pointInPolygon Hàm kiểm tra điểm trong polygon.
 * @returns {Array<object>} Danh sách phòng thỏa toàn bộ điều kiện.
 */
export function filterRooms({
  rooms,
  priceRange,
  minArea,
  status,
  category = "all",
  selectedAttributes = [],
  query,
  busEnabled,
  wardEnabled,
  wardRing,
  radiusKm,
  school,
  busStops,
  busRadiusMeters = 300,
  distanceMeters,
  pointWithinBuffer,
  pointWithinAnyBuffer,
  pointInPolygon
}) {
  return rooms.filter((room) => {
    const properties = room.properties;
    const point = roomPoint(room);

    // Lọc giá: giá bằng 0 hoặc không có giá sẽ không đạt khi người dùng
    // đang chọn một khoảng giá cụ thể.
    const matchesPrice =
      !priceRange ||
      (priceRange.min === null && priceRange.max === null) ||
      (properties.price > 0 &&
        (priceRange.min === null || properties.price >= priceRange.min) &&
        (priceRange.max === null || properties.price <= priceRange.max));

    // Chỉ giữ phòng có diện tích hợp lệ và không nhỏ hơn mức tối thiểu.
    const matchesArea =
      !minArea || (properties.area > 0 && properties.area >= minArea);

    const matchesCategory =
      category === "all" || properties.categoryKey === category;

    // `every` nghĩa là phòng phải có tất cả thuộc tính người dùng đã chọn.
    // Hai thuộc tính đặc biệt được tính từ dữ liệu lồng nhau hoặc danh sách số
    // điện thoại thay vì đọc trực tiếp từ `properties.attributes`.
    const matchesAttributes = selectedAttributes.every((attribute) => {
      if (attribute === "hasPhone") return Array.isArray(properties.contactPhones) && properties.contactPhones.length > 0;
      if (attribute === "hasDeposit") return properties.depositVnd > 0;
      return Boolean(properties.attributes?.[attribute]);
    });

    // Với `"all"`, không giới hạn bán kính; ngược lại kiểm tra khoảng cách
    // đường thẳng đến trường bằng hàm buffer đã chuyển sang UTM.
    const matchesSchoolRadius =
      radiusKm === "all" ||
      pointWithinBuffer(point, school, Number(radiusKm) * 1000);

    const matchesQuery =
      !query ||
      `${properties.name} ${properties.address} ${properties.id}`
        .toLocaleLowerCase("vi")
        .includes(query);
    const matchesStatus = status === "all" || properties.status === status;

    // Điều kiện xe buýt là OR giữa các trạm: gần ít nhất một trạm là đạt.
    const matchesBus =
      !busEnabled || pointWithinAnyBuffer(point, busStops, busRadiusMeters);

    // Chỉ gọi point-in-polygon khi người dùng thực sự bật truy vấn trong vùng.
    const matchesWard =
      !wardEnabled || !wardRing || pointInPolygon(point, wardRing);

    return (
      matchesPrice &&
      matchesArea &&
      matchesStatus &&
      matchesCategory &&
      matchesAttributes &&
      matchesQuery &&
      matchesBus &&
      matchesWard &&
      matchesSchoolRadius
    );
  });
}

/**
 * Sắp xếp kết quả phòng theo tiêu chí người dùng chọn.
 *
 * Khi hai phòng có cùng tiêu chí chính, hàm dùng giá hoặc khoảng cách làm
 * tiêu chí phụ để thứ tự ổn định hơn.
 *
 * @param {Array<object>} items Danh sách phòng sau khi đã lọc.
 * @param {string} mode Chế độ: `distance-asc`, `area-desc` hoặc mặc định giá tăng.
 * @param {Function} distanceKm Hàm tính khoảng cách tới trường.
 * @returns {Array<object>} Bản sao danh sách đã được sắp xếp.
 */
export function sortRooms(items, mode, distanceKm) {
  return [...items].sort((a, b) => {
    if (mode === "distance-asc") {
      return distanceKm(a) - distanceKm(b);
    }
    if (mode === "area-desc") {
      return (
        b.properties.area - a.properties.area ||
        a.properties.price - b.properties.price
      );
    }
    return (
      a.properties.price - b.properties.price ||
      distanceKm(a) - distanceKm(b)
    );
  });
}
