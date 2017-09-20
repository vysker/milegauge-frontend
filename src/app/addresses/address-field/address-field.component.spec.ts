import { DebugElement } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddressFieldComponent } from './address-field.component';
import MOCK_ADDRESSES from '../mock/mock-addresses';
import { GoogleMapsApiService } from '../../google/maps/google-maps-api.service';
import { GoogleMapsApiLoaderService } from '../../google/maps/google-maps-api-loader.service';

describe('AddressFieldComponent', () => {
  let component: AddressFieldComponent;
  let fixture: ComponentFixture<AddressFieldComponent>;
  let de: DebugElement;
  let inputAddress;
  let selectEl;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [ FormsModule ],
      declarations: [ AddressFieldComponent ],
      providers: [ GoogleMapsApiService, GoogleMapsApiLoaderService ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddressFieldComponent);
    component = fixture.componentInstance;
    component.address = MOCK_ADDRESSES[0];
    component.addresses = MOCK_ADDRESSES;
    fixture.detectChanges();

    de = fixture.debugElement.query(By.css('input.address'));
    inputAddress = de.nativeElement;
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

  it('setValue() should copy selected address to the "address" property', () => {
    fixture.detectChanges();
    component.setValue(component.addresses[1].id);
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      expect(component.address).toEqual(component.addresses[1]);
    });
  });

  it('setValue() should copy address to input fields', () => {
    fixture.detectChanges();
    component.setValue(component.addresses[1].id);
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      expect(inputAddress.value).toEqual(component.addresses[1].fullName);
    });
  });

  it('selecting a value from the dropdown should trigger select', () => {
    fixture.detectChanges();
    selectEl.value = component.addresses[1].id;
    selectEl.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      expect(component.address).toEqual(component.addresses[1]);
    });
  });
});
