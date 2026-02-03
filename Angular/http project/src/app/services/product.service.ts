import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ObjectUnsubscribedErrorCtor } from 'rxjs/internal/util/ObjectUnsubscribedError';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiurl='http://localhost:3000/products';
  constructor(private http:HttpClient) { }
  //get:fetch all the product
  getProduct(): Observable<Product[]>{
    return this.http.get<Product[]>(this.apiurl);
  }
  //post:Add anew product
  addProduct(Product:Product):Observable<Product>{
    return this.http.post<Product>(this.apiurl,Product);
  }
  //put :update product
  updateProduct(product:Product):Observable<Product>{
    const url=`${this.apiurl}/${product.id}`;
    return this.http.put<Product>(url,product);
  }
  deleteProduct(id:number):Observable<any>{
    const url=`${this.apiurl}/${id}`;
    return this.http.delete(url);
  }
}
