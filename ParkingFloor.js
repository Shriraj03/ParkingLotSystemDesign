// ParkingFloor.js
export default class ParkingFloor {
  constructor(floorNumber, parkingSpots = []) {
    this.floorNumber = floorNumber;
    this.parkingSpots = parkingSpots; // array of ParkingSpot
  }

  // returns first matching free spot or null
  getAvailableSpot(vehicleType, spotPreferenceGetter) {
    // spotPreferenceGetter(vehicleType) => array of acceptable SpotType in priority order
    const allowedSpotTypes = spotPreferenceGetter(vehicleType);
    for (const allowed of allowedSpotTypes) {
      const spot = this.parkingSpots.find(s => s.spotType === allowed && s.isFree());
      if (spot) return spot;
    }
    return null;
  }

  updateAvailability() {
    // optional: return counts by type
    const counts = { free: 0, total: this.parkingSpots.length };
    counts.free = this.parkingSpots.filter(s => s.isFree()).length;
    return counts;
  }
}
