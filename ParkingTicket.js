// ParkingTicket.js
export default class ParkingTicket {
  constructor(ticketId, vehicle, parkingSpot, entryTime = new Date()) {
    this.ticketId = ticketId;
    this.vehicle = vehicle;
    this.parkingSpot = parkingSpot;
    this.entryTime = entryTime;
    this.exitTime = null;
    this.totalFee = 0;
  }

  closeTicket(exitTime, fee) {
    this.exitTime = exitTime;
    this.totalFee = fee;
  }
}
