
export type FlightStatus = 'On Time' | 'Delayed' | 'Cancelled';

export interface Flight {
  flightNumber: string;
  source: string;
  destination: string;
  departureTime: string; // e.g., '10:30 AM'
  status: FlightStatus;
}
