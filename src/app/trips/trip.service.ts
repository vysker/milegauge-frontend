import { Injectable } from '@angular/core';

import { Trip } from './trip';
import { AbstractService } from '../shared/abstract.service';

const apiPath: string = new Trip().getApiPath();

@Injectable()
export class TripService extends AbstractService<Trip> {
  getPath(): string {
    return apiPath;
  }
}
