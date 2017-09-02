import { Component, OnInit, Input, Output } from '@angular/core';
import { TripType } from '../models/trip-type';

@Component({
  selector: 'mg-trip-type-field',
  templateUrl: './trip-type-field.component.html',
  styleUrls: ['./trip-type-field.component.css']
})
export class TripTypeFieldComponent implements OnInit {
  @Input() @Output() tripType: TripType;

  private tripTypes = TripType;

  constructor() { }

  ngOnInit() {
    if (!this.tripType) {
      this.tripType = TripType.BUSINESS;
    }
  }

  select(type: TripType) {
    this.tripType = type;
  }

}
