import { Address } from '../addresses/address';
import { TripType } from './trip-type';
import { Model } from '../shared/model';

export class Trip extends Model {
  date: Date;
  mileage: number;
  from: Address;
  to: Address;
  distance: number;
  detour: number;
  type: TripType;
  inProgress: boolean;
  finished: boolean;

  constructor() {
    super();

    this.date = new Date();
    this.mileage = 0;
    this.from = new Address();
    this.to = new Address();
    this.distance = 0;
    this.detour = 0;
    this.type = TripType.Business;
    this.inProgress = false;
    this.finished = false;
  }
}
