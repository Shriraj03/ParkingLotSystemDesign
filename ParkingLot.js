// ParkingLot.js
import ParkingTicket from './ParkingTicket.js';
import NearestSpotStrategy from './NearestSpotStrategy.js';
import FeeCalculator from './FeeCalculator.js';
import { VehicleType, SpotType } from './enums.js';

function defaultSpotPreferenceGetter(vehicleType) {
  // priority lists: smallest acceptable first
  switch (vehicleType) {
    case VehicleType.MOTORCYCLE:
      return [SpotType.SMALL, SpotType.MEDIUM, SpotType.LARGE];
    case VehicleType.CAR:
      return [SpotType.MEDIUM, SpotType.LARGE];
    case VehicleType.BUS:
      return [SpotType.LARGE];
    default:
      return [SpotType.MEDIUM, SpotType.LARGE];
  }
}

export default class ParkingLot {
  constructor({ name, address, floors = [], spotAllocationStrategy = null, feeCalculator = null }) {
    this.name = name;
    this.address = address;
    this.floors = floors;
    this.spotAllocationStrategy = spotAllocationStrategy ?? new NearestSpotStrategy(defaultSpotPreferenceGetter);
    this.feeCalculator = feeCalculator ?? new FeeCalculator({});
    this.tickets = new Map(); // ticketId -> ParkingTicket
    this.ticketCounter = 0;

    // simple in-memory lock to avoid race in this single-process example.
    // For production, use DB transactions or distributed locks (Redis).
    this._allocating = false;
  }

  _generateTicketId() {
    this.ticketCounter += 1;
    return `TICKET-${String(this.ticketCounter).padStart(6, '0')}`;
  }

  // Basic sync wrapper to handle tiny race windows in single-node, single-thread scenario.
  // If you expect concurrent JS async entry calls, wrap call sites in proper db/distributed locks.
  async checkIn(vehicle) {
    // allocate spot
    // Using synchronous code here - if checkIn will perform async I/O later, convert to locking via DB
    const found = this.spotAllocationStrategy.findSpot(this.floors, vehicle.vehicleType);
    if (!found) {
      throw new Error('No spot available for this vehicle type');
    }
    const { floor, spot } = found;

    // assign vehicle to spot
    spot.assignVehicle(vehicle);
    vehicle.entryTime = new Date();

    const ticketId = this._generateTicketId();
    const ticket = new ParkingTicket(ticketId, vehicle, { floorNumber: floor.floorNumber, spotId: spot.id }, vehicle.entryTime);
    this.tickets.set(ticketId, ticket);
    return ticket;
  }

  checkOut(ticketId) {
    const ticket = this.tickets.get(ticketId);
    if (!ticket) throw new Error('Invalid ticket');

    if (ticket.exitTime) throw new Error('Ticket already closed');

    const exitTime = new Date();
    const fee = this.feeCalculator.calculateFee(ticket.vehicle.vehicleType, ticket.entryTime, exitTime);

    // free the spot: find actual ParkingSpot object and free it
    const floorObj = this.floors.find(f => f.floorNumber === ticket.parkingSpot.floorNumber);
    if (!floorObj) throw new Error('Internal error: floor not found');

    const spotObj = floorObj.parkingSpots.find(s => s.id === ticket.parkingSpot.spotId);
    if (!spotObj) {
      throw new Error('Internal error: spot not found');
    }

    spotObj.removeVehicle();
    ticket.closeTicket(exitTime, fee);

    // keep ticket for records
    return { fee, ticket };
  }

  getAvailableSpots() {
    const counts = {};
    for (const floor of this.floors) {
      for (const spot of floor.parkingSpots) {
        counts[spot.spotType] = (counts[spot.spotType] || 0) + (spot.isFree() ? 1 : 0);
      }
    }
    return counts;
  }

  // Useful helper to find ticket by vehicle number (if lost ticket flow)
  findOpenTicketByVehicleNumber(vehicleNumber) {
    for (const ticket of this.tickets.values()) {
      if (!ticket.exitTime && ticket.vehicle.vehicleNumber === vehicleNumber) {
        return ticket;
      }
    }
    return null;
  }
}
