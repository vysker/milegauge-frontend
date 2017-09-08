import { Model } from '../shared/model';

export class Address extends Model {
  street: string;
  number: string;
  city: string;

  constructor() {
    super();

    this.street = '';
    this.number = '';
    this.city = '';
  }

  clone(): Address {
    const _address: Address = new Address();
    _address.id = this.id;
    _address.street = this.street;
    _address.number = this.number;
    _address.city = this.city;

    return _address;
  }

}
