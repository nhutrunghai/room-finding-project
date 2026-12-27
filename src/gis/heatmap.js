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
