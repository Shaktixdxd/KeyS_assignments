
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { HomeComponent } from './pages/home/home.component';
import { FlightsComponent } from './pages/flights/flights.component';
import { FlightDetailsComponent } from './pages/flight-details/flight-details.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { AdminComponent } from './admin/admin/admin.component';
import { AddFlightComponent } from './admin/add-flight/add-flight.component';
import { ManageFlightsComponent } from './admin/manage-flights/manage-flights.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    FlightsComponent,
    FlightDetailsComponent,
    NotFoundComponent,
    AdminComponent,
    AddFlightComponent,
    ManageFlightsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
