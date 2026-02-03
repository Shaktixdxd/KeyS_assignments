
// src/app/flights/flights.component.ts
import { Component, OnInit } from '@angular/core';
import { flight } from '../models/flight-model';
import { FlightService } from '../services/flight.service';

type SortKey = keyof flight;

@Component({
  selector: 'app-root',
  templateUrl: './flights.component.html',
  styleUrls: ['./flights.component.css']
})
export class FlightsComponent implements OnInit {
  flights: flight[] = [];
  loading = false;
  error = '';

  statuses: flight['status'][] = ['On Time', 'Delayed', 'Cancelled'];

  // filter + sort state
  search = { source: '', destination: '' };
  sort: { by: SortKey; desc: boolean } = { by: 'ticketPrice', desc: false };

  showAdd = false;
  newFlight: Omit<flight, 'id'> = {
    flightNumber: '',
    airline: '',
    source: '',
    destination: '',
    departureTime: '', // bound to <input type="datetime-local">
    ticketPrice: 0,
    status: 'On Time'
  };

  constructor(private api: FlightService) {}

  ngOnInit(): void {
    this.load();
  }

  // ---- CRUD ----
  load(): void {
    this.loading = true;
    this.error = '';
    this.api.getAll().subscribe({
      next: data => (this.flights = data || []),
      error: err => {
        console.error(err);
        this.error = 'Failed to load flights';
      },
      complete: () => (this.loading = false)
    });
  }

  toggleAdd(): void {
    this.showAdd = !this.showAdd;
    if (!this.showAdd) {
      this.newFlight = {
        flightNumber: '',
        airline: '',
        source: '',
        destination: '',
        departureTime: '',
        ticketPrice: 0,
        status: 'On Time'
      };
    }
  }

  addFlight(): void {
    this.error = '';
    const payload = { ...this.newFlight, departureTime: this.toIso(this.newFlight.departureTime) };
    this.api.add(payload).subscribe({
      next: () => {
        this.toggleAdd();
        this.load();
      },
      error: err => {
        console.error(err);
        this.error = 'Failed to add flight';
      }
    });
  }

  updateFlight(flight: flight): void {
    this.error = '';
    const payload = { ...flight, departureTime: this.toIso(flight.departureTime) };
    this.api.update(flight.id, payload).subscribe({
      error: err => {
        console.error(err);
        this.error = 'Failed to update flight';
      }
    });
  }

  deleteFlight(id: number): void {
    this.error = '';
    if (!confirm('Delete this flight?')) return;
    this.api.remove(id).subscribe({
      next: () => (this.flights = this.flights.filter(f => f.id !== id)),
      error: err => {
        console.error(err);
        this.error = 'Failed to delete flight';
      }
    });
  }

  // ---- Helpers ----
  toIso(value: string): string {
    // If input is from <input type="datetime-local">, it's like "2026-01-20T10:30"
    // Convert to ISO for consistent server storage. If already ISO, keep it.
    if (!value) return value;
    if (/Z$/.test(value)) return value;
    const d = new Date(value);
    return isNaN(d.getTime()) ? value : d.toISOString();
  }

  trackById(_: number, f: flight) { return f.id; }
}
