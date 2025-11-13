// FeeCalculator.js
export default class FeeCalculator {
  // parkingRates: Map/obj { VEHICLE_TYPE: ratePerHour }
  constructor(parkingRates = {}) {
    this.parkingRates = parkingRates;
    this.graceMinutes = 15; // example: first 15 minutes free
  }

  // entry, exit are Date objects
  calculateFee(vehicleType, entryTime, exitTime) {
    if (!(entryTime instanceof Date) || !(exitTime instanceof Date)) {
      throw new Error('entryTime and exitTime must be Date objects');
    }
    const ms = exitTime - entryTime;
    if (ms <= 0) return 0;

    const minutes = Math.ceil(ms / (1000 * 60));
    if (minutes <= this.graceMinutes) return 0;

    const hours = Math.ceil(minutes / 60); // charge by hour (ceil)
    const rate = this.parkingRates[vehicleType] ?? 0;
    return hours * rate;
  }
}
