import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { Brand } from '../../interfaces/brand';
import { BrandsService } from '../../services/brands.service';

@Component({
  selector: 'app-brands',
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css'
})
export class BrandsComponent implements OnInit , OnDestroy {
  constructor(private brandsService:BrandsService){}


  getAllBrandsSubscription!:Subscription
  allBrandsList!:Brand[]


  ngOnInit(): void {
     this.getAllBrandsSubscription = this.brandsService.getAllBrands().subscribe({
      next:(response)=>{
        this.allBrandsList = response.data
        console.log(this.allBrandsList);
        
      }
    })
  }

  ngOnDestroy(): void {
    if (this.getAllBrandsSubscription!=undefined) {
      
      this.getAllBrandsSubscription.unsubscribe()
    }
  }
}
