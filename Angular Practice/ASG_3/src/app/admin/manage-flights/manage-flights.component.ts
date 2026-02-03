
import { Component, OnInit } from '@angular/core';
import { FlightService, Flight } from '../../core/flight.service';

@Component({
  selector: 'app-manage-flights',
  templateUrl: './manage-flights.component.html',
  styleUrls: ['./manage-flights.component.css']
})
export class ManageFlightsComponent implements OnInit {
  flights: Flight[] = [];
  constructor(private flightService: FlightService) {}
  ngOnInit(): void {
    this.flights = this.flightService.getAll();
  }
}
