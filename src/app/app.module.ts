import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { TripNewComponent } from './trips/trip-new/trip-new.component';
import { AddressFieldComponent } from './addresses/address-field/address-field.component';
import { AppRoutingModule } from './app-routing.module';
import { TripTypeFieldComponent } from './trips/trip-type-field/trip-type-field.component';
import { AddressService } from './addresses/address.service';
import { TripService } from './trips/trip.service';
import { TabBarComponent } from './tab-bar/tab-bar.component';
import { TripHistoryComponent } from './trips/trip-history/trip-history.component';
import { MockTripService } from './trips/mock/mock-trip.service';
import { TripServiceProvider } from './trips/trip.service.provider';
import { DateFieldComponent } from './shared/date-field/date-field.component';

import { GoogleMapsModule } from './google/maps/google-maps.module';

@NgModule({
  declarations: [
    AppComponent,
    TripNewComponent,
    AddressFieldComponent,
    TripTypeFieldComponent,
    DateFieldComponent,
    TabBarComponent,
    TripHistoryComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    HttpClientModule,
    AppRoutingModule,
    GoogleMapsModule
  ],
  providers: [AddressService, TripServiceProvider],
  bootstrap: [AppComponent]
})
export class AppModule { }
