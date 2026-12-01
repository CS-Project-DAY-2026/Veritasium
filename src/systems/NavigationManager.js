import { INVESTIGATION_STAGES } from '../config/constants.js';

export class NavigationManager {
  constructor(initialZone = 'AETHER_CITY_PLAZA_TEST') {
    this.currentZone = initialZone;
    this.listeners = [];
  }

  setZone(zoneId) {
    this.currentZone = zoneId;
    this.listeners.forEach((fn) => fn(zoneId));
  }

  getAvailableStages() {
    return [...INVESTIGATION_STAGES];
  }

  onChange(callback) {
    this.listeners.push(callback);
  }
}