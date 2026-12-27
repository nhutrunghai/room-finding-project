export function roomPoint(room) {
  const [longitude, latitude] = room.geometry.coordinates;
  return [latitude, longitude];
}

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
    const matchesPrice =
      !priceRange ||
      (priceRange.min === null && priceRange.max === null) ||
      (properties.price > 0 &&
        (priceRange.min === null || properties.price >= priceRange.min) &&
        (priceRange.max === null || properties.price <= priceRange.max));
    const matchesArea =
      !minArea || (properties.area > 0 && properties.area >= minArea);
    const matchesCategory =
      category === "all" || properties.categoryKey === category;
    const matchesAttributes = selectedAttributes.every((attribute) => {
      if (attribute === "hasPhone") return Array.isArray(properties.contactPhones) && properties.contactPhones.length > 0;
      if (attribute === "hasDeposit") return properties.depositVnd > 0;
      return Boolean(properties.attributes?.[attribute]);
    });
    const matchesSchoolRadius =
      radiusKm === "all" ||
      pointWithinBuffer(point, school, Number(radiusKm) * 1000);
    const matchesQuery =
      !query ||
      `${properties.name} ${properties.address} ${properties.id}`
        .toLocaleLowerCase("vi")
        .includes(query);
    const matchesStatus = status === "all" || properties.status === status;
    const matchesBus =
      !busEnabled || pointWithinAnyBuffer(point, busStops, busRadiusMeters);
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
