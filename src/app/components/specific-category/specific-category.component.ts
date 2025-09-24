
import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { CategoriesService } from '../../services/categories.service';
import { Product } from '../../interfaces/product';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-specific-category',
  templateUrl: './specific-category.component.html',
  styleUrl: './specific-category.component.css'
})
export class SpecificCategoryComponent implements OnInit , OnDestroy {
  constructor(private categoriesService : CategoriesService){}

  @Input() specificCategoryId!:string
  categoryProductsList!:Product[]|[] 
  getCategoryProductssubscription!:Subscription
  errorMSg!:String
  ngOnInit(): void {
    
    this.categoriesService.getCategoryProducts(this.specificCategoryId).subscribe({
      next:(response)=>{ 
        this.categoryProductsList = response.data; 
      },
      error:(err)=>{console.log(err);
        this.errorMSg = err.message
      }
    })
  }





   ngOnDestroy(): void {
    if (this.getCategoryProductssubscription!= undefined) {
      this.getCategoryProductssubscription.unsubscribe()
    }
    
  }
}
