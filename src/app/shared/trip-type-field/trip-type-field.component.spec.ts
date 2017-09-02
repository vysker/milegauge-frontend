import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TripTypeFieldComponent } from './trip-type-field.component';

describe('TripTypeFieldComponent', () => {
  let component: TripTypeFieldComponent;
  let fixture: ComponentFixture<TripTypeFieldComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TripTypeFieldComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TripTypeFieldComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
