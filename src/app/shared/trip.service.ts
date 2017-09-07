import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs/Rx';
import { ReplaySubject } from 'rxjs/ReplaySubject';

import { Trip } from './models/trip';
import MOCK_TRIPS from './mock/mock-trips';
import { AbstractService } from './abstract.service';

const apiPath: string = new Trip().getApiPath();

@Injectable()
export class TripService extends AbstractService<Trip> {
  getPath(): string {
    return apiPath;
  }
}
