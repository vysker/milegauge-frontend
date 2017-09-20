import { Injectable, Inject } from '@angular/core';
import { Observable } from 'rxjs/Rx';
import { ReplaySubject } from 'rxjs/ReplaySubject';
import { environment } from '../../../environments/environment';

@Injectable()
export class GoogleMapsApiLoaderService {
  private callbackName: string = 'mgOnLoadGoogleMapsScript';
  private loaded: boolean = false;
  loaded$: ReplaySubject<boolean> = new ReplaySubject<boolean>(1);

  // constructor() {
  //   this.getScriptSrc(); // called here for debugging
  // }

  // src: https://github.com/SebastianM/angular-google-maps/blob/master/packages/core/services/maps-api-loader/lazy-maps-api-loader.ts
  load(): Observable<boolean> {
    if (this.loaded) {
      return Observable.of(true);
    }

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.async = true;
    script.defer = true;
    script.src = this.getScriptSrc();

    window[this.callbackName] = () => { this.onLoad(); };
    document.body.appendChild(script);

    return this.loaded$.asObservable();
  }

  private onLoad() {
    this.loaded$.next(true);
  }

  private getScriptSrc(): string {
    const protocol = 'https:';
    const baseUrl = 'maps.googleapis.com/maps/api/js';
    const config = {
      key: environment.googleMapsApiKey,
      libraries: 'places',
      callback: this.callbackName
    };
    const params = Object.keys(config)
      .map((key: string) => {
        return {key: key, value: config[key]};
      })
      .map((entry: {key: string, value: string}) => {
        return `${entry.key}=${entry.value}`;
      })
      .join('&');
    return `${protocol}//${baseUrl}?${params}`;
  }
}
