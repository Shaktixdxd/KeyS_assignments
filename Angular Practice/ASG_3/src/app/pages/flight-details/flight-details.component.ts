
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { FlightService, Flight } from '../../core/flight.service';

@Component({
  selector: 'app-flight-details',
  templateUrl: './flight-details.component.html',
  styleUrls: ['./flight-details.component.css']
})
export class FlightDetailsComponent implements OnInit, OnDestroy {
  flightId!: number;
  flight?: Flight;
  private sub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private flightService: FlightService
  ) {}

  ngOnInit(): void {
    // Subscribe to param changes so navigating from /flights/101 -> /flights/202 in-place updates
    this.sub = this.route.paramMap.subscribe((params: ParamMap) => {
      const idParam = params.get('id');
      const id = Number(idParam);
      if (Number.isNaN(id)) {
        this.flight = undefined;
        return;
      }
      this.flightId = id;
      this.flight = this.flightService.getById(id);
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  backToList() {
    this.router.navigate(['/flights']);
  }
}
