
import { Injectable } from '@angular/core';

export interface Flight {
  id: number;
  flightNo: string;
  from: string;
  to: string;
  depart: string;   // ISO strings for simplicity
  arrive: string;
}

@Injectable({ providedIn: 'root' })
export class FlightService {
  private flights: Flight[] = [
    { id: 101, flightNo: 'AI-101', from: 'DEL', to: 'BOM', depart: '2026-01-21T09:00', arrive: '2026-01-21T11:05' },
    { id: 202, flightNo: '6E-202', from: 'DEL', to: 'BLR', depart: '2026-01-21T13:30', arrive: '2026-01-21T16:00' },
    { id: 303, flightNo: 'UK-303', from: 'DEL', to: 'GOI', depart: '2026-01-21T18:10', arrive: '2026-01-21T20:20' }
  ];

  getAll() {
    return this.flights;
  }

  getById(id: number) {
    return this.flights.find(f => f.id === id);
  }
}
