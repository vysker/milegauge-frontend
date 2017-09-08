import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TripHistoryComponent } from './trip-history.component';
import { TripService } from '../../shared/trip.service';

describe('TripHistoryComponent', () => {
  let component: TripHistoryComponent;
  let fixture: ComponentFixture<TripHistoryComponent>;
  let de;
  let tripElementAmount;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TripHistoryComponent ],
      providers: [ TripService ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TripHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    de = fixture.debugElement.queryAll(By.css('.trip'));
    tripElementAmount = de.length;
  });

  it('should display all trips from TripService', () => {
    expect(tripElementAmount).toBe(component.trips.length);
  });
});
