import { Component, OnDestroy, OnInit } from '@angular/core';
import { WishlistService } from '../../services/wishlist.service';
import { Product } from '../../interfaces/product';
import { CartService } from '../../services/cart.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css'
})
export class WishlistComponent implements OnDestroy {



  constructor(private wishlistService: WishlistService, private cartService: CartService) { }

  wishlistItems!: Product[]
  addproductToCartSuccessMsg!: string
  removeProductFromWishlistMsg: string = "product removed from wish list successfuly"
  isProductAddedToCart: boolean = false
  isProductremovedFromWishlist: boolean = false
  getLoggedUserWishlistSubscription!:Subscription
  removeProductFromWishlistSubscription!:Subscription
  addProductToCartSubscription!:Subscription

  ngOnInit(): void {
    this.handleGetWishlistProducts()
  }



  handleGetWishlistProducts() {
   this.getLoggedUserWishlistSubscription = this.wishlistService.GetLoggedUserWishlist().subscribe({
      next: (resonse) => {
        this.wishlistItems = resonse.data
      },
      error: (err) => {
        console.log(err);
      }
    })
  }



  deleteItemFromWishlist(id: string) {
    
   this.removeProductFromWishlistSubscription = this.wishlistService.RemoveProductFromWishlist(id).subscribe({
      next: (response) => {
        //* =========> ? notify WishListProductsIdsSubj with products in my wish list ? <==========
        this.wishlistService.WishListProductsIdsSubj.next(response.data) 
        this.handleGetWishlistProducts()
        //* =========> ? update cart icon numbers ? <==========
        this.wishlistService.getWishlistItemsNumber()
        //* =========> ? handle Alert message     ? <=========== 
        this.isProductremovedFromWishlist = true
        setInterval(() => { this.isProductremovedFromWishlist = false }, 2000)
        
      }
    })




  }


//* ========== ? add product from my wish list to my cart ? ===============
  addWishlistProductToCart(id: string) {
   this.addProductToCartSubscription = this.cartService.addProductToCart(id).subscribe({
      next: (response) => {
        this.addproductToCartSuccessMsg = response.message
        this.isProductAddedToCart = true
      
        setInterval(() => { this.isProductAddedToCart = false }, 2000)

        this.cartService.cartItemsQuantitySubject.next(response.numOfCartItems)
      }
    })
  }

//* ========== ? unsubscripe? ===============
  ngOnDestroy(): void {
    this.addProductToCartSubscription?.unsubscribe()
    this.getLoggedUserWishlistSubscription?.unsubscribe()
    this.removeProductFromWishlistSubscription?.unsubscribe()
  }

}
