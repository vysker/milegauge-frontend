import { DebugElement } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { TripNewComponent } from './trip-new.component';
import { Trip } from '../trip';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AddressFieldComponent } from '../../addresses/address-field/address-field.component';
import { TripTypeFieldComponent } from '../trip-type-field/trip-type-field.component';
import { AddressService } from '../../addresses/address.service';
import { TripService } from '../trip.service';
import { TripServiceProvider } from '../trip.service.provider';
import { DateFieldComponent } from '../../shared/date-field/date-field.component';
import { GoogleMapsApiService } from '../../google/maps/google-maps-api.service';
import { GoogleMapsApiLoaderService } from '../../google/maps/google-maps-api-loader.service';

describe('TripNewComponent', () => {
  let component: TripNewComponent;
  let fixture: ComponentFixture<TripNewComponent>;
  let de: DebugElement;
  let el;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [ ReactiveFormsModule, FormsModule, HttpClientModule ],
      declarations: [ TripNewComponent, AddressFieldComponent, TripTypeFieldComponent, DateFieldComponent ],
      providers: [ TripServiceProvider, AddressService, GoogleMapsApiService, GoogleMapsApiLoaderService ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TripNewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    de = fixture.debugElement.query(By.css('[formControlName="date"]'));
    el = de.nativeElement;
  });

  it('date input field should bind to trip.date', () => {
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      const tripDate = component.trip.date.toLocaleDateString();
      const tripInputDate = component.form.get('date').value.toLocaleDateString();
      expect(tripInputDate).toEqual(tripDate);
    });
  });

  it('trip.date should be today\'s date', () => {
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      const tripDate = component.trip.date.toLocaleDateString();
      expect(tripDate).toEqual(new Date().toLocaleDateString());
    });
  });

  it('trip.mileage should be latest mileage', () => {
    // TODO
  });

  it('trip.from should be current location', () => {
    // TODO
  });

  it('trip.to should be "work" if trip.from is "home" and vice versa', () => {
    // TODO
  });
});
