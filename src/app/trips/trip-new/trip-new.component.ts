import { Component, OnInit, Inject } from '@angular/core';

import { Trip } from '../trip';
import { TripTypeFieldComponent } from '../trip-type-field/trip-type-field.component';
import { AddressFieldComponent } from '../../addresses/address-field/address-field.component';
import { Address } from '../../addresses/address';
import { AddressService } from '../../addresses/address.service';
import { TripService } from '../trip.service';
import { TripServiceToken } from '../trip.service.provider';

@Component({
  selector: 'mg-trip-new',
  templateUrl: './trip-new.component.html',
  styleUrls: ['./trip-new.component.css']
})
export class TripNewComponent implements OnInit {
  trip: Trip = new Trip();
  addresses: Address[] = [];

  constructor(
    @Inject(TripServiceToken) private tripService: TripService,
    private addressService: AddressService) { }

  ngOnInit() {
    this.addressService.index()
      .do((addresses) => this.addresses = addresses)
      .do(() => this.init())
      .first()
      .subscribe()
      .unsubscribe();
  }

  init() {
    if (this.addresses && this.addresses.length > 0) {
      this.trip.from = this.addresses[0];

      if (this.addresses.length > 1) {
        this.trip.to = this.addresses[1];
      }
    }
  }

  start() {
    this.trip.inProgress = true;
    this.tripService.create(this.trip);
  }

  stop() {
    this.trip.inProgress = false;
    this.trip.finished = true;
    this.tripService.update(this.trip);
  }

  setTripDate(event) {
    this.trip.date = new Date(event);
  }

}
