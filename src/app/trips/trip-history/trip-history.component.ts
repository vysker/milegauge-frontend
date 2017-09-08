import { Component, OnInit, OnDestroy, AfterViewInit, Inject } from '@angular/core';
import { Subscription } from 'rxjs/Subscription';

import { Trip } from '../trip';
import { TripType } from '../trip-type';
import { TripService } from '..//trip.service';
import { TripServiceToken } from '../trip.service.provider';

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
    @Inject(TripServiceToken) private tripService: TripService
  ) { }

  ngOnInit() {
    this.tripService.init();
    this.tripSubscription = this.tripService.items$
      .subscribe(trips => this.trips = trips);
  }

  ngOnDestroy() {
    this.tripSubscription.unsubscribe();
  }

}
