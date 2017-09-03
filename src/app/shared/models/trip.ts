import { Address } from './address';
import { TripType } from './trip-type';

export class Trip {
  date: Date;
  mileage: number;
  from: Address;
  to: Address;
  distance: number;
  detour: number;
  type: TripType;
  finished: boolean;

  constructor() {
    this.date = new Date();
    this.mileage = 0;
    this.from = new Address();
    this.to = new Address();
    this.distance = 0;
    this.detour = 0;
    this.type = TripType.Business;
    this.finished = false;
  }
}
