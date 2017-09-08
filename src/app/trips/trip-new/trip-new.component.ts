import { Component, OnInit, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { Trip } from '../trip';
import { DateFieldComponent } from '../../shared/date-field/date-field.component';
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
  form: FormGroup;

  constructor(
    @Inject(TripServiceToken) private tripService: TripService,
    private addressService: AddressService,
    private formBuilder: FormBuilder
  ) {
    this.buildForm();
  }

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

  buildForm() {
    this.form = this.formBuilder.group({
      date:       [this.trip.date, Validators.required],
      mileage:    [this.trip.mileage, Validators.required],
      from:       [this.trip.from, Validators.required],
      to:         [this.trip.to, Validators.required],
      distance:   [this.trip.distance, Validators.required],
      detour:     [this.trip.detour, Validators.required],
      type:       [this.trip.type, Validators.required],
      inProgress: [this.trip.inProgress, Validators.required],
      finished:   [this.trip.finished, Validators.required]
    });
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
