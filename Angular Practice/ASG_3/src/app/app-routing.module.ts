
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { FlightsComponent } from './pages/flights/flights.component';
import { FlightDetailsComponent } from './pages/flight-details/flight-details.component';
import { AdminComponent } from './admin/admin/admin.component';
import { AddFlightComponent } from './admin/add-flight/add-flight.component';
import { ManageFlightsComponent } from './admin/manage-flights/manage-flights.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' }, 
  { path: 'home', component: HomeComponent },         
  { path: 'flights', component: FlightsComponent },   

  
  { path: 'flights/:id', component: FlightDetailsComponent },

  
  {
    path: 'admin',
    component: AdminComponent,
    children: [
      { path: 'add-flight', component: AddFlightComponent },
      { path: 'manage-flights', component: ManageFlightsComponent },
      { path: '', redirectTo: 'manage-flights', pathMatch: 'full' } // optional default child
    ]
  },

  
  { path: '**', component: NotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    scrollPositionRestoration: 'enabled', 
    anchorScrolling: 'enabled'            
  })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
