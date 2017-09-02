import { Component, OnInit } from '@angular/core';
import { Trip } from '../shared/models/trip';
import { TripTypeFieldComponent } from '../shared/trip-type-field/trip-type-field.component';
import { AddressFieldComponent } from '../shared/address-field/address-field.component';

@Component({
  selector: 'mg-trip-new',
  templateUrl: './trip-new.component.html',
  styleUrls: ['./trip-new.component.css']
})
export class TripNewComponent implements OnInit {
  private trip: Trip = new Trip();

  constructor() { }

  ngOnInit() {
  }

  start() {
    this.trip.finished = true;
    console.log('started', this.trip);
  }

  stop() {
    this.trip.finished = false;
    console.log('stopped', this.trip);
  }

  setTripDate(event) {
    this.trip.date = new Date(event);
  }

}
