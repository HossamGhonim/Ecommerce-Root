import { Component, inject, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../interfaces/product';
import { CartService } from '../../services/cart.service';
import { jwtDecode } from 'jwt-decode';
import { AuthService } from '../../services/auth.service';
import { DecodedToken } from '../../interfaces/decoded-token';
import { WishlistService } from '../../services/wishlist.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  productsService = inject(ProductsService)
  authService = inject(AuthService)
  wishlistService = inject(WishlistService)

  productsList!:Product[]


  ngOnInit(): void {
      this.productsService.getAllProducts().subscribe({
        next:(response)=>{
         
          this.productsList = response.data;
          }, 
        error(err) {
          console.log("the error",err);
          
        },  
      })

      this.wishlistService.GetLoggedUserWishlist().subscribe({
        next:(response)=>{
        console.log(  response.data.map((curr: any)=>{return curr.id}));
        
          // this.wishlistService.WishListProductsIdsSubj.next(response.data.map((curr: any)=>{return curr.id})) 
        }
      })


    } 
   

    
   
 
  
 
}
