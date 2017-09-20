import { Component, Input, Output, forwardRef, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { NgModel, ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { Address } from '../address';
import { AbstractMGControlValueAccessor } from '../../shared/abstract-mg-control-value-accessor';
import { GoogleMapsApiService } from '../../google/maps/google-maps-api.service';

@Component({
  selector: 'mg-address-field',
  templateUrl: './address-field.component.html',
  styleUrls: ['./address-field.component.css'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => AddressFieldComponent),
    multi: true
  }]
})
export class AddressFieldComponent extends AbstractMGControlValueAccessor implements AfterViewInit, OnDestroy {
  @Input() @Output() address: Address;
  @Input() addresses: Address[];
  @ViewChild('address') addressInputField: ElementRef;

  addressText: string = '';
  validAddress: boolean = false;

  constructor(private mapsService: GoogleMapsApiService) {
    super();
  }

  ngAfterViewInit() {
    this.mapsService.ready$
    .subscribe(ready => this.mapsService.registerAutocompleter(
      this.addressInputField.nativeElement, this.handleGoogleAutocomplete
    ));
  }

  setValue(addressId: Number) {
    addressId = Number(addressId);
    const selectedAddress = this.addresses.find(a => a.id === addressId);

    if (selectedAddress) {
      this.address = selectedAddress.clone();
      this.addressText = this.address.fullName;
      this.propagateChange(this.address);
    }
  }

  resetId() {
    this.address.id = -1;
  }

  writeValue(obj: any) {
    if (obj instanceof Address) {
      this.address = obj.clone();
      this.setValue(this.address.id);
      // this.propagateChange(this.address);
    } else {
      this.setValue(obj);
    }
  }

  handleGoogleAutocomplete(address: Address) {
    if (address.isValid()) {
      this.writeValue(address);
      this.validAddress = true;
    } else {
      this.validAddress = false;
    }
  }

  ngOnDestroy() {
    this.mapsService.unregisterAutocompleter(this.addressInputField.nativeElement);
  }

}
