import { DebugElement } from '@angular/core';
import { APP_BASE_HREF } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { By } from '@angular/platform-browser';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TripHistoryComponent } from './trip-history.component';
import { TripService } from '../trip.service';
import { AppModule } from '../../app.module';
import { TripServiceProvider } from '../trip.service.provider';

describe('TripHistoryComponent', () => {
  let component: TripHistoryComponent;
  let fixture: ComponentFixture<TripHistoryComponent>;
  let de;
  let tripElementAmount;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [ HttpClientModule ],
      declarations: [ TripHistoryComponent ],
      providers: [
        TripServiceProvider,
        { provide: APP_BASE_HREF, useValue: '/' }
      ]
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
