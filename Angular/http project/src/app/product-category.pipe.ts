import { Pipe, PipeTransform } from '@angular/core';
import { Product } from './models/product.model';

@Pipe({
  name: 'productCategory'
})
export class ProductCategoryPipe implements PipeTransform {

  transform(products:Product[] , category:String): Product[] {
    if(!category||category==="ALL")
    {
      return products;
    }
    return products.filter(products=>products.category===category)
  }

}
