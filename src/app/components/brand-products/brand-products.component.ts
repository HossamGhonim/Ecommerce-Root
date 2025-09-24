import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { BrandsService } from '../../services/brands.service';
import { Product } from '../../interfaces/product';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-brand-products',
  templateUrl: './brand-products.component.html',
  styleUrl: './brand-products.component.css'
})
export class BrandProductsComponent  implements OnInit  , OnDestroy{
  constructor(private brandsServive : BrandsService){}
  brandProductsList!:Product[]|[] 
  getBrandProductsSubscription!:Subscription
 @Input() brandId !:string
 errorMSg!:String
  ngOnInit(): void {
   this.getBrandProductsSubscription = this.brandsServive.getBrandProducts(this.brandId).subscribe({
      next:(response)=>{
        this.brandProductsList = response.data
        console.log(this.brandProductsList);
        
      },
       error:(err)=>{console.log(err);
        this.errorMSg = err.message
      }
    })
  }



   ngOnDestroy(): void {
   if (this.getBrandProductsSubscription!= undefined) {
     this.getBrandProductsSubscription.unsubscribe()
   }
  }
}
