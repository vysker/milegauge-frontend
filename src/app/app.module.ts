import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppComponent } from './app.component';
import { TripNewComponent } from './trip/trip-new/trip-new.component';
import { AddressFieldComponent } from './shared/address-field/address-field.component';
import { AppRoutingModule } from './app-routing.module';
import { TripTypeFieldComponent } from './shared/trip-type-field/trip-type-field.component';
import { AddressService } from './shared/address.service';
import { TripService } from './shared/trip.service';
import { TabBarComponent } from './tab-bar/tab-bar.component';
import { TripHistoryComponent } from './trip/trip-history/trip-history.component';
import { HttpClientModule } from '@angular/common/http';
import { MockTripService } from './shared/mock/mock-trip.service';
import { TripServiceProvider } from './shared/trip.service.provider';

@NgModule({
  declarations: [
    AppComponent,
    TripNewComponent,
    AddressFieldComponent,
    TripTypeFieldComponent,
    TabBarComponent,
    TripHistoryComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    CommonModule,
    HttpClientModule,
    AppRoutingModule
  ],
  providers: [AddressService, TripServiceProvider],
  bootstrap: [AppComponent]
})
export class AppModule { }
