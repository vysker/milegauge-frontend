import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppComponent } from './app.component';
import { TripNewComponent } from './trip/trip-new.component';
import { AddressFieldComponent } from './shared/address-field/address-field.component';
import { AppRoutingModule } from './app-routing.module';
import { TripTypeFieldComponent } from './shared/trip-type-field/trip-type-field.component';
import { AddressService } from './shared/address.service';

@NgModule({
  declarations: [
    AppComponent,
    TripNewComponent,
    AddressFieldComponent,
    TripTypeFieldComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    CommonModule,
    AppRoutingModule
  ],
  providers: [AddressService],
  bootstrap: [AppComponent]
})
export class AppModule { }
