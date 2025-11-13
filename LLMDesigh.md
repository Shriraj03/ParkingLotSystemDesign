

//Parking lot
Class ParkingLot {
    name: String
    address: String
    floors: List<ParkingFloor>
    spotAllocationStrategy: SpotAllocationStrategy
    feeCalculator: FeeCalculator

    checkIn(vehicle: Vehicle): ParkingTicket
    checkOut(ticketId: String): double
    getAvailableSpots(): Map<VehicleType, Integer>
}

//Parking Floor
Class ParkingFloor {
     floorNumber: int
     parkingSpots: List<ParkingSpot>

     getAvailableSpot(vehicleType: VehicleType): ParkingSpot
     updateAvailability()
}


//parking Spot
Class ParkingSpot {
    - id: String
    - spotType: SpotType
    - isAvailable: boolean
    - currentVehicle: Vehicle

    + assignVehicle(vehicle: Vehicle)
    + removeVehicle()
    + isFree(): boolean
}


//Vehicle
Class Vehicle {
    - vehicleNumber: String
    - vehicleType: VehicleType
    - entryTime: DateTime
    - exitTime: DateTime
}


//ParkingTicket
Class ParkingTicket {
    - ticketId: String
    - vehicle: Vehicle
    - parkingSpot: ParkingSpot
    - entryTime: DateTime
    - exitTime: DateTime
    - totalFee: double

    + closeTicket(exitTime: DateTime, fee: double)
}


//ParkingRate
Class ParkingRate {
    - vehicleType: VehicleType
    - ratePerHour: double
}

//FeeCalculator
Class FeeCalculator {
    - parkingRates: Map<VehicleType, ParkingRate>

    + calculateFee(vehicleType: VehicleType, entryTime: DateTime, exitTime: DateTime): double
}



Interface SpotAllocationStrategy {
    + findSpot(floors: List<ParkingFloor>, vehicleType: VehicleType): ParkingSpot
}

Class NearestSpotStrategy implements SpotAllocationStrategy {
    + findSpot(floors: List<ParkingFloor>, vehicleType: VehicleType): ParkingSpot
}


Enum VehicleType {
    MOTORCYCLE,
    CAR,
    BUS
}

Enum SpotType {
    SMALL,
    MEDIUM,
    LARGE
}
