import { Component,OnInit } from '@angular/core';
import { Product } from './product';
import { ProductService } from './product.service';
import { SailorService } from './seller.service';
 
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
  title = 'KeysightProject';
 
  //products: Product[] | undefined;
  //productService;
 
  newData:any;
  message: string= ""
 
  constructor(private demoService: SailorService){}
 
  ngOnInit(): void {
    this.newData = this.demoService.Sailors;  // pulling Sailors Array from the service class
    this.message = this.demoService.getData(); // calling the method of sailor service class
  }
 
  /*getProducts(){
    this.products =  this.productService.getProducts()
  }*/
}