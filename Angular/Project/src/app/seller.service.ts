
 
import { Injectable } from '@angular/core';
 
@Injectable({
  providedIn: 'root'
})
export class SailorService {
 
  constructor() { }
 
  Sailors =[
    {
      id:11,
      sname:"Salior1",
      rating:7
    },
     {
      id:22,
      sname:"Salior2",
      rating:9
    },
     {
      id:33,
      sname:"Salior3",
      rating:6
    }
  ]
 
  getData(){
    return "This is the list of sailors and their ratings"
  }
}
 