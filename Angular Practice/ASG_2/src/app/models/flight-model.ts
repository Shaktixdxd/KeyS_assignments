

export interface flight {
  id: number;
  flightNumber: string;
  airline: string;
  source: string;
  destination: string;
  departureTime: string; 
  ticketPrice: number;
  status: 'On Time' | 'Delayed' | 'Cancelled';
}
