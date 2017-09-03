import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddressFieldComponent } from './address-field.component';
import { FormsModule } from '@angular/forms';
import MOCK_ADDRESSES from '../mock/mock-addresses';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

describe('AddressFieldComponent', () => {
  let component: AddressFieldComponent;
  let fixture: ComponentFixture<AddressFieldComponent>;
  let de: DebugElement;
  let inputStreet;
  let inputNumber;
  let inputCity;
  let selectEl;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [ FormsModule ],
      declarations: [ AddressFieldComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddressFieldComponent);
    component = fixture.componentInstance;
    component.address = MOCK_ADDRESSES[0];
    component.addresses = MOCK_ADDRESSES;
    fixture.detectChanges();

    de = fixture.debugElement.query(By.css('input.street'));
    inputStreet = de.nativeElement;
    de = fixture.debugElement.query(By.css('input.number'));
    inputNumber = de.nativeElement;
    de = fixture.debugElement.query(By.css('input.city'));
    inputCity = de.nativeElement;
    de = fixture.debugElement.query(By.css('select'));
    selectEl = de.nativeElement;
  });

  it('should have an X amount of selectable addresses', () => {
    fixture.detectChanges();

    expect(selectEl.options.length).toBe(component.addresses.length);
  });

  // it('input should initially be equal to first known address', () => {
  //   fixture.detectChanges();

  //   expect(inputStreet.value).toBe(component.addresses[0].street);
  //   expect(inputNumber.value).toBe(component.addresses[0].number);
  //   expect(inputCity.value).toBe(component.addresses[0].city);
  // });

  it('should copy selected address to input fields', () => {
    fixture.detectChanges();
    component.select(component.addresses[1].id);
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      expect(inputStreet.value).toBe(component.addresses[1].street);
    });
  });
});
