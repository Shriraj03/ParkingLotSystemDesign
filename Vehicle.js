// Vehicle.js
export default class Vehicle {
  constructor(vehicleNumber, vehicleType) {
    this.vehicleNumber = vehicleNumber;
    this.vehicleType = vehicleType;
    this.entryTime = null; // set at check-in
    this.exitTime = null;  // set at check-out
  }
}
