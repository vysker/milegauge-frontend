import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Rx';
import { Address } from './models/address';
import MOCK_ADDRESSES from './mock/mock-addresses';

@Injectable()
export class AddressService {

  constructor() { }

  index(): Observable<Address[]> {
    return Observable.of(MOCK_ADDRESSES);
  }

}
