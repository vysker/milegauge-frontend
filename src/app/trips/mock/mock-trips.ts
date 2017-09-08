import { Trip } from '../trip';
import MOCK_ADDRESSES from '../../addresses/mock/mock-addresses';

const MOCK_TRIPS: Trip[] = [];

let trip: Trip = new Trip();
trip.date = new Date();
trip.from = MOCK_ADDRESSES[0];
trip.to = MOCK_ADDRESSES[1];
trip.distance = 10;
trip.mileage = 93986;
MOCK_TRIPS.push(trip);

trip = new Trip();
trip.date = new Date(Date.now() - (60 * 24));
trip.from = MOCK_ADDRESSES[0];
trip.to = MOCK_ADDRESSES[1];
trip.distance = 10;
trip.mileage = 93986;
MOCK_TRIPS.push(trip);

trip = new Trip();
trip.date = new Date(Date.now() - (60 * 24 * 2));
trip.from = MOCK_ADDRESSES[0];
trip.to = MOCK_ADDRESSES[1];
trip.distance = 10;
trip.mileage = 93986;
MOCK_TRIPS.push(trip);

export default MOCK_TRIPS;
