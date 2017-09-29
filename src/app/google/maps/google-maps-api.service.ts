import { Injectable } from '@angular/core';

import { ReplaySubject } from 'rxjs/ReplaySubject';

import { GoogleMapsApiLoaderService } from './google-maps-api-loader.service';
import { Address } from '../../addresses/address';

import {} from '@types/googlemaps';

// https://developers.google.com/maps/documentation/javascript/examples/places-autocomplete-addressform

@Injectable()
export class GoogleMapsApiService {
  private static readonly pacContainerClassName: string = 'pac-container';
  private static readonly pacContainerCustomClassName: string = 'mg-gm-pac';
  private static readonly autocompleteClassName: string = 'mg-gm-ac';
  private autocompleteCounter: number = 0;
  private autocompleters: AutocompleteBundle[] = [];
  ready$: ReplaySubject<boolean> = new ReplaySubject<boolean>(1);

  constructor(private loader: GoogleMapsApiLoaderService) {
    this.loader.load().subscribe(loaded => this.ready$.next(loaded));
  }

  /**
   * Applies Google Places autocompletion to an input element.
   * The callback can be used to catch the selected autocomplete result.
   * @param inputElement Input element that should get autocompletion.
   * @param callback Gets called when autocomplete is done. Passes Address as argument.
   */
  registerAutocompleter(inputElement: HTMLInputElement, callback: Function) {
    const autocomplete = new google.maps.places.Autocomplete(
      inputElement,
      { types: ['geocode'] }
    );

    const listener = autocomplete.addListener(
      'place_changed',
      () => callback(Address.fromGooglePlace(autocomplete.getPlace()))
    );

    setTimeout(() => {
      // Timeout is used because the DOM element has to be created.
      const pacElement = this.getLatestPacContainer();
      if (!pacElement) {
        return;
      }

      const id = this.autocompleteCounter;

      this.labelGoogleElements(inputElement, pacElement, id);
      this.autocompleters[id] = new AutocompleteBundle(inputElement, pacElement, autocomplete, listener, id);

      this.autocompleteCounter++;
    }, 100);
  }

  /**
   * Removes the Google Places autcompletion from an input element.
   * @param inputElement Input element that autocompletion should be removed from.
   */
  unregisterAutocompleter(inputElement: HTMLInputElement) {
    const id = Number.parseInt(this.getAutocompleteId(inputElement));
    if (!this.autocompleters[id]) {
      return;
    }

    google.maps.event.removeListener(this.autocompleters[id].listener);
    this.autocompleters[id].pacElement.remove();
    this.autocompleters.slice(id);

    /* // Former method of unregistering an autocompleter
    const pacElement = this.getMatchingPacContainer(inputElement);
    if (pacElement) {
      pacElement.remove();
    } else {
      console.error('Failed to find matching pac container for autocompleter.');
    }
    */
  }

  private labelGoogleElements(inputElement: Element, pacElement: Element, id: number) {
    inputElement.classList.add(`${GoogleMapsApiService.autocompleteClassName}${id}`);
    pacElement.classList.add(`${GoogleMapsApiService.pacContainerCustomClassName}${id}`);
  }

  private getLatestPacContainer(): Element {
    const elements = document.getElementsByClassName(GoogleMapsApiService.pacContainerClassName);

    for (let i = 0; i < elements.length; i++) {
      const el = elements[i];
      if (!this.hasPacId(el)) {
        return el;
      }
    }

    return null;
  }

  private getMatchingPacContainer(inputElement: HTMLInputElement): Element {
    const results = document.getElementsByClassName(
      `${GoogleMapsApiService.pacContainerCustomClassName}${this.getAutocompleteId(inputElement)}`
    );
    return results.length > 0 ? results[0] : null;
  }

  private getAutocompleteId(el: HTMLElement): string {
    const classes = el.classList;

    for (let i = 0; i < classes.length; i++) {
      if (classes[i].includes(GoogleMapsApiService.autocompleteClassName)) {
        return classes[i].substring(GoogleMapsApiService.autocompleteClassName.length, classes[i].length);
      }
    }

    console.error('Failed to find autocomplete id in autocompleter classnames.');
    return '';
  }

  private hasPacId(pacElement: Element): boolean {
    if (pacElement.className.includes(GoogleMapsApiService.pacContainerCustomClassName)) {
      return true;
    }

    return false;
  }

}

class AutocompleteBundle {
  inputElement: HTMLInputElement;
  pacElement: Element;
  autocomplete: google.maps.places.Autocomplete;
  listener: google.maps.MapsEventListener;
  id: number;

  constructor(
    inputElement: HTMLInputElement,
    pacElement: Element,
    autocomplete: google.maps.places.Autocomplete,
    listener: google.maps.MapsEventListener,
    id: number
  ) {
    this.inputElement = inputElement;
    this.pacElement = pacElement;
    this.autocomplete = autocomplete;
    this.listener = listener;
    this.id = id;
  }
}
