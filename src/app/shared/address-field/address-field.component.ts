import { Component, OnInit, Input, Output } from '@angular/core';
import { NgModel } from '@angular/forms';
import { Address } from '../models/address';

@Component({
  selector: 'mg-address-field',
  templateUrl: './address-field.component.html',
  styleUrls: ['./address-field.component.css']
})
export class AddressFieldComponent implements OnInit {
  @Input() @Output() address: Address;
  @Input() addresses: Address[];

  constructor() { }

  ngOnInit() {
  }

  select(addressId: Number) {
    const selectedAddress = this.addresses.find(a => a.id === addressId);

    if (selectedAddress) {
      this.address = selectedAddress;
    }
  }

}
