import { DebugElement } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { TripTypeFieldComponent } from './trip-type-field.component';
import { TripType } from '../models/trip-type';
import { Trip } from '../models/trip';

describe('TripTypeFieldComponent', () => {
  let component: TripTypeFieldComponent;
  let fixture: ComponentFixture<TripTypeFieldComponent>;
  let de: DebugElement;
  let buttonLeft;
  let buttonRight;

  const trip: Trip = new Trip();
  let tripType: TripType = trip.type;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TripTypeFieldComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TripTypeFieldComponent);
    component = fixture.componentInstance;
    component.tripType = tripType;
    fixture.detectChanges();

    de = fixture.debugElement.query(By.css('button'));
    buttonLeft = de.nativeElement;
    de = fixture.debugElement.query(By.css('button:nth-of-type(2)'));
    buttonRight = de.nativeElement;
  });

  it('should be set to TripType\'s default value', () => {
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      expect(component.tripType).toBe(TripType.Business);
    });
  });

  it('leftmost button should be active initially', () => {
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      expect(buttonLeft.getAttribute('class')).toContain('active');
    });
  });

  it('rightmost button should be inactive initially', () => {
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      expect(buttonRight.getAttribute('class')).not.toContain('active');
    });
  });

  it('should select a value on click', () => {
    fixture.detectChanges();
    component.tripType = TripType.Business;
    component.select(TripType.Private);
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      expect(component.tripType).toBe(TripType.Private);
    });
  });

  it('button should activate on select', () => {
    fixture.detectChanges();
    component.tripType = TripType.Business;
    component.select(TripType.Private);
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      expect(buttonRight.getAttribute('class')).toContain('active');
    });
  });

  it('other button should deactivate on select', () => {
    fixture.detectChanges();
    component.tripType = TripType.Business;
    component.select(TripType.Private);
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      expect(buttonLeft.getAttribute('class')).not.toContain('active');
    });
  });
});
