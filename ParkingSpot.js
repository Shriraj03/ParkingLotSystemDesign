// ParkingSpot.js
import { SpotType } from './enums.js';

export default class ParkingSpot {
  constructor(id, spotType = SpotType.MEDIUM) {
    this.id = id;
    this.spotType = spotType;
    this.isAvailable = true;
    this.currentVehicle = null; // Vehicle instance when occupied
  }

  assignVehicle(vehicle) {
    if (!this.isAvailable) throw new Error(`Spot ${this.id} is already occupied`);
    this.currentVehicle = vehicle;
    this.isAvailable = false;
  }

  removeVehicle() {
    this.currentVehicle = null;
    this.isAvailable = true;
  }

  isFree() {
    return this.isAvailable;
  }
}
