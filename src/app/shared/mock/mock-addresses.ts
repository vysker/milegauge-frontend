import { Address } from '../models/address';

const MOCK_ADDRESSES: Address[] = [];

let a = new Address();
a.id = 1;
a.street = 'A. Hendriksstraat';
a.number = '1';
a.city = 'Alkmaar';
MOCK_ADDRESSES.push(a);

a = new Address();
a.id = 2;
a.street = 'B. Berendsstraat';
a.number = '2';
a.city = 'Breda';
MOCK_ADDRESSES.push(a);

a = new Address();
a.id = 3;
a.street = 'C. Cornelisstraat';
a.number = '3';
a.city = 'Coevorden';
MOCK_ADDRESSES.push(a);

export default MOCK_ADDRESSES;
