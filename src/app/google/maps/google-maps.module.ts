import { NgModule } from '@angular/core';

import { GoogleMapsApiLoaderService } from './google-maps-api-loader.service';
import { GoogleMapsApiService } from './google-maps-api.service';

@NgModule({
  providers: [ GoogleMapsApiLoaderService, GoogleMapsApiService ]
})
export class GoogleMapsModule { }
