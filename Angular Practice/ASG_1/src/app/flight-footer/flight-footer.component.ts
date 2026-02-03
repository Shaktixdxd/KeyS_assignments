
import { Component } from '@angular/core';

@Component({
  selector: 'app-flight-footer',
  templateUrl: './flight-footer.component.html',
  styleUrls: ['./flight-footer.component.css']
})
export class FlightFooterComponent {
  year = 2026; // as per your spec
  appName = 'Flight Management System';
}
