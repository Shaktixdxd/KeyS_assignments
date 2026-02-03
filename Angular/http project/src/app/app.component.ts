import { Component } from '@angular/core';
import {ProductService} from './services/product.service'
import { Product } from './models/product.model';
@Component({
  selector: 'app-root1',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Http_project';
  products:Product[]=[];
  selectedcategory:string='ALL';
  sortoption='';
  constructor(private productservice:ProductService){}
  getallproduct()
  {
    this.productservice.getProduct().subscribe(data=>{
      console.log('GET:',data);
      this.products=data;
    })
  }
  addproduct()
  {
    const newProduct:Product =
    {
      id:0,
      name:'smart watch',
      description: 'wearable device',
      price:250,
      category: 'Electronic'
    }
    this.productservice.addProduct(newProduct).subscribe(data=>{
      console.log('post:',data);
      this.getallproduct();
    })
  }
  updateproduct()
  {
    const newProduct:Product =
    {
      id:1,
      name:'smart watch x series',
      description: 'wearable device with latest AI tech',
      price:950,
      category: 'Electronic'
    }
    this.productservice.updateProduct(newProduct).subscribe(data=>{
      console.log('put:',data);
      this.getallproduct();
    })
  }
  deleteproduct(){
  this.productservice.deleteProduct(2).subscribe(()=>{
    console.log('delete:product successfully');
    this.getallproduct();
  })
}


}
