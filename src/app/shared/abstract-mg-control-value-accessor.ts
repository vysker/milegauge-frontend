import { ControlValueAccessor } from '@angular/forms';

export abstract class AbstractMGControlValueAccessor implements ControlValueAccessor {
  propagateChange: (_: any) => {} = (_): {} => ({});

  abstract setValue(value: any);

  writeValue(obj: any) {
    if (obj !== undefined) {
      this.setValue(obj);
    }
  }

  registerOnChange(fn: any) {
    this.propagateChange = fn;
  }

  registerOnTouched(fn: any) { }

  setDisabledState?(isDisabled: boolean) { }

}
