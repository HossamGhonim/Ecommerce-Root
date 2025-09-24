import { Product } from './../interfaces/product';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'searchProduct'
})
export class SearchPipe implements PipeTransform {

  transform(list:Product[] , term:string = ""){
    return list?.filter((product)=>product.title.toLowerCase().includes(term.toLowerCase()));
  }

}
