import { Injectable } from '@angular/core';

import { Trip } from './models/trip';
import { AbstractService } from './abstract.service';

const apiPath: string = new Trip().getApiPath();

@Injectable()
export class TripService extends AbstractService<Trip> {
  getPath(): string {
    return apiPath;
  }
}
