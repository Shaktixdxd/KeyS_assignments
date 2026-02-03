
import { Component, OnInit } from '@angular/core';
import { Flight } from '../models/flight';
import { FlightService } from '../flight.service';

@Component({
  selector: 'app-flight-list',
  templateUrl: './flight-list.component.html',
  styleUrls: ['./flight-list.component.css']
})
export class FlightListComponent implements OnInit {
  flights: Flight[] = [];

  constructor(private flightService: FlightService) {}

  ngOnInit(): void {
    this.flights = this.flightService.getFlights();
  }

 
  statusMessage(status: Flight['status']): string {
    if (status === 'Delayed') return 'Flight is delayed. Please check announcements.';
    if (status === 'Cancelled') return 'Flight has been cancelled. Contact support.';
    return 'On schedule.';
  }
}
