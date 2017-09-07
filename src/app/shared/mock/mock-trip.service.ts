import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { MockService } from './mock.service';
import { Trip } from '../models/trip';
import MOCK_TRIPS from './mock-trips';

@Injectable()
export class MockTripService extends MockService<Trip> {
  constructor(protected http: HttpClient) {
    super(MOCK_TRIPS, http);
  }
}
