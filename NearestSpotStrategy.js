// NearestSpotStrategy.js
import SpotAllocationStrategy from './SpotAllocationStrategy.js';
import { SpotType } from './enums.js';

/*
 Simple nearest-first strategy:
 - iterate floors in ascending order (0..n)
 - for each floor, prefer smaller spot that fits (priority list)
*/
export default class NearestSpotStrategy extends SpotAllocationStrategy {
  constructor(spotPreferenceGetter) {
    super();
    // spotPreferenceGetter(vehicleType) => array of spot types in priority order
    this.spotPreferenceGetter = spotPreferenceGetter;
  }

  findSpot(floors, vehicleType) {
    for (const floor of floors) {
      const spot = floor.getAvailableSpot(vehicleType, this.spotPreferenceGetter);
      if (spot) return { floor, spot };
    }
    return null;
  }
}
