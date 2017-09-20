import { Model } from '../shared/model';

export class Address extends Model {
  private _street: string;
  private _number: string;
  private _city: string;
  private _country: string;
  private _fullName: string;

  constructor() {
    super();

    this.street = '';
    this.number = '';
    this.city = '';
    this.country = '';
    this.fullName = '';
  }

  static fromGooglePlace(place): Address {
    const address: Address = new Address();

    for (const component of place.address_components) {
      switch (component.types[0]) {
        case 'route':
          address.street = component.long_name;
          break;
        case 'street_number':
          address.number = component.long_name;
          break;
        case 'locality':
          address.city = component.long_name;
          break;
        case 'country':
          address.country = component.long_name;
          break;

        default:
          break;
      }
    }

    return address;
  }

  set street(street: string) {
    this._street = street;

    this.generateFullName();
  }

  get street(): string { return this._street; }

  set number(number: string) {
    this._number = number;

    this.generateFullName();
  }

  get number(): string { return this._number; }

  set city(city: string) {
    this._city = city;

    this.generateFullName();
  }

  get city(): string { return this._city; }

  set country(country: string) {
    this._country = country;

    this.generateFullName();
  }

  get country(): string { return this._country; }

  set fullName(fullName: string) {
    this._fullName = fullName;
  }

  get fullName(): string { return this._fullName; }

  generateFullName() {
    let fullName = null;

    if (this.street) {
      fullName = [this.street, this.number].join(' ');
      fullName = [fullName, this.city].join(', ');
    }

    this.fullName = fullName || this.city;
  }

  isValid(): boolean {
    return this.street.length > 0 && this.number.length > 0 && this.city.length > 0;
  }

  clone(): Address {
    const address: Address = new Address();
    address.id = this.id;
    address.street = this.street;
    address.number = this.number;
    address.city = this.city;
    address.country = this.country;
    address.fullName = this.fullName;

    return address;
  }

}
