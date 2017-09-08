import { Component, OnInit, Input, Output, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { TripType } from '../trip-type';
import { AbstractMGControlValueAccessor } from '../../shared/abstract-mg-control-value-accessor';

@Component({
  selector: 'mg-trip-type-field',
  templateUrl: './trip-type-field.component.html',
  styleUrls: ['./trip-type-field.component.css'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => TripTypeFieldComponent),
    multi: true
  }]
})
export class TripTypeFieldComponent extends AbstractMGControlValueAccessor implements OnInit {
  @Input() @Output() tripType: TripType;

  private tripTypes = TripType;

  ngOnInit() {
    if (!this.tripType) {
      this.tripType = TripType.Business;
    }
  }

  setValue(type: TripType) {
    this.tripType = type;
    this.propagateChange(this.tripType);
  }

  writeValue(obj: any): void {
    if (obj !== undefined && obj !== '') {
      this.setValue(obj);
    }
  }

}
