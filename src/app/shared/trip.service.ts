import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs/Rx';
import { ReplaySubject } from 'rxjs/ReplaySubject';

import { Trip } from './models/trip';
import MOCK_TRIPS from './mock/mock-trips';

@Injectable()
export class TripService {
  private trips: Trip[] = [];
  trips$: ReplaySubject<Trip[]> = new ReplaySubject<Trip[]>(1);

  constructor() {
    this.init();
  }

  init() {
    this.index();
  }

  index(): Observable<Trip[]> {
    this.trips = MOCK_TRIPS;
    this.notify();

    return Observable.of(this.trips);
  }

  create(trip: Trip): Observable<boolean> {
    this.trips.push(trip);
    this.notify();

    return Observable.of(true);
  }

  update(trip: Trip): Observable<boolean> {
    const index = this.trips.indexOf(trip);
    this.trips[index] = trip;
    this.notify();

    return Observable.of(true);
  }

  notify() {
    this.trips$.next(this.trips);
  }

}
