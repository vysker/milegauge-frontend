import { Component, Input, forwardRef } from '@angular/core';
import { NgModel, NG_VALUE_ACCESSOR } from '@angular/forms';

import { AbstractMGControlValueAccessor } from '../abstract-mg-control-value-accessor';

@Component({
  selector: 'mg-date-field',
  template: `<input type="date" [ngModel]="date | date: 'yyyy-MM-dd'" (ngModelChange)="setValue($event)" />`,
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => DateFieldComponent),
    multi: true
  }]
})
export class DateFieldComponent extends AbstractMGControlValueAccessor {
  @Input() date: Date;

  setValue(date: Date) {
    this.date = date;
  }

}
