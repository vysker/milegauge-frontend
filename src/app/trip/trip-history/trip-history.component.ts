import { Component, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { Subscription } from 'rxjs/Subscription';

import { TripService } from '../../shared/trip.service';
import { Trip } from '../../shared/models/trip';
import { TripType } from '../../shared/models/trip-type';
import { MockTripService } from '../../shared/mock/mock-trip.service';

@Component({
  selector: 'mg-trip-history',
  templateUrl: './trip-history.component.html',
  styleUrls: ['./trip-history.component.css']
})
export class TripHistoryComponent implements OnInit, OnDestroy {
  trips: Trip[] = [];
  TripType = TripType;

  tripSubscription: Subscription;

  constructor(
    // private tripService: TripService
    private tripService: MockTripService
  ) { }

  ngOnInit() {
    this.tripService.init();
    this.tripSubscription = this.tripService.items$
      .do(trips => console.log(trips))
      .subscribe(trips => this.trips = trips);
  }

  ngOnDestroy() {
    this.tripSubscription.unsubscribe();
  }

}
