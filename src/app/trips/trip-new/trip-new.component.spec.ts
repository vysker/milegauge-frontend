import { DebugElement } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { TripNewComponent } from './trip-new.component';
import { Trip } from '../trip';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AddressFieldComponent } from '../../addresses/address-field/address-field.component';
import { TripTypeFieldComponent } from '../trip-type-field/trip-type-field.component';
import { AddressService } from '../../addresses/address.service';
import { TripService } from '../trip.service';
import { TripServiceProvider } from '../trip.service.provider';

describe('TripNewComponent', () => {
  let component: TripNewComponent;
  let fixture: ComponentFixture<TripNewComponent>;
  let de: DebugElement;
  let el;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [ FormsModule, HttpClientModule ],
      declarations: [ TripNewComponent, AddressFieldComponent, TripTypeFieldComponent ],
      providers: [ TripServiceProvider, AddressService ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TripNewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    de = fixture.debugElement.query(By.css('#trip-date'));
    el = de.nativeElement;
  });

  it('date input field should bind to trip.date', () => {
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      const tripDate = fixture.componentInstance.trip.date.toLocaleDateString();
      const tripInputDate = new Date(el.value).toLocaleDateString();
      expect(tripInputDate).toBe(tripDate);
    });
  });

  it('trip.date should be today\'s date', () => {
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      const tripDate = fixture.componentInstance.trip.date.toLocaleDateString();
      expect(tripDate).toBe(new Date().toLocaleDateString());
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
