import { InjectionToken } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

import { AbstractService } from './abstract.service';
import { MockService } from './mock/mock.service';
import { TripService } from './trip.service';
import { MockTripService } from './mock/mock-trip.service';
import { Trip } from './models/trip';

const serviceFactory = (http: HttpClient): AbstractService<Trip> => {
  let provided: AbstractService<Trip>;
  if (environment.production) {
    provided = new TripService(http);
  } else {
    provided = new MockTripService(http);
  }

  return provided;
};

export const TripServiceToken = new InjectionToken<AbstractService<Trip>>('TripService');

export const TripServiceProvider = {
  provide: TripServiceToken,
  useFactory: serviceFactory,
  deps: [ HttpClient ]
};
