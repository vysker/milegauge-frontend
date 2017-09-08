import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Trip } from '../trip';
import { MockService } from '../../shared/mock.service';
import MOCK_TRIPS from './mock-trips';

@Injectable()
export class MockTripService extends MockService<Trip> {
  constructor(protected http: HttpClient) {
    super(MOCK_TRIPS, http);
  }
}
