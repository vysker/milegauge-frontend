import { Component, OnInit } from '@angular/core';
import { TripService } from '../../shared/trip.service';
import { Trip } from '../../shared/models/trip';
import { TripType } from '../../shared/models/trip-type';

@Component({
  selector: 'mg-trip-history',
  templateUrl: './trip-history.component.html',
  styleUrls: ['./trip-history.component.css']
})
export class TripHistoryComponent implements OnInit {
  trips: Trip[] = [];
  TripType = TripType;

  constructor(
    private tripService: TripService
  ) { }

  ngOnInit() {
    // this.tripService.index().subscribe((trips) => console.log('hoi', trips));

    // this.tripService.trips$
    //   .do((trips) => this.trips = trips)
    //   .subscribe();

    this.tripService.trips$
      .do(trips => this.trips = trips)
      .subscribe();
  }

}
