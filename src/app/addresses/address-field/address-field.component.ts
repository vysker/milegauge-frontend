import { Component, Input, Output, forwardRef } from '@angular/core';
import { NgModel, ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { Address } from '../address';
import { AbstractMGControlValueAccessor } from '../../shared/abstract-mg-control-value-accessor';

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
export class AddressFieldComponent extends AbstractMGControlValueAccessor {
  @Input() @Output() address: Address;
  @Input() addresses: Address[];

  setValue(addressId: Number) {
    addressId = Number(addressId);
    const selectedAddress = this.addresses.find(a => a.id === addressId);

    if (selectedAddress) {
      this.address = selectedAddress.clone();
      this.propagateChange(this.address);
    }
  }

  resetId() {
    this.address.id = -1;
  }

  writeValue(obj: any) {
    if (obj instanceof Address) {
      this.address = obj.clone();
      this.propagateChange(this.address);
    } else {
      this.setValue(obj);
    }
  }

}
