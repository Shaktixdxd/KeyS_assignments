
// src/app/services/flight.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { flight } from '../models/flight-model';


@Injectable({ providedIn: 'root' })
export class FlightService {
   private baseUrl='http://localhost:3000/flights';

  constructor(private http: HttpClient) {}

  getAll(): Observable<flight[]> {
    return this.http.get<flight[]>(this.baseUrl);
  }

  add(flight: Omit<flight, 'id'>): Observable<flight> {
    return this.http.post<flight>(this.baseUrl, flight);
  }

  update(id: number, flight: Partial<flight>): Observable<flight> {
    return this.http.put<flight>(`${this.baseUrl}/${id}`, flight);
  }

  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
