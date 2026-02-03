
import { Injectable } from '@angular/core';
import { Flight } from './models/flight';

@Injectable({ providedIn: 'root' })
export class FlightService {
 
  private flights: Flight[] = [
    { flightNumber: 'SK101', source: 'Delhi', destination: 'Mumbai', departureTime: '08:30 AM', status: 'On Time' },
    { flightNumber: 'SK205', source: 'Bengaluru', destination: 'Hyderabad', departureTime: '10:15 AM', status: 'Delayed' },
    { flightNumber: 'SK309', source: 'Kolkata', destination: 'Chennai', departureTime: '01:50 PM', status: 'Cancelled' },
    { flightNumber: 'SK412', source: 'Pune', destination: 'Jaipur', departureTime: '04:05 PM', status: 'On Time' },
  ];

  getFlights(): Flight[] {
   
    return this.flights;
  }
}
