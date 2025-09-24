import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  constructor(private httpClient: HttpClient) {
 this.getWishlistProductsIds()

   }

  WishListProductsIdsSubj = new BehaviorSubject<string[]>([])

  wishlistItemsNumSubject = new BehaviorSubject<number>(0)
 

  AddProductToWishlist(productId: string): Observable<any> {
    return this.httpClient.post("https://ecommerce.routemisr.com/api/v1/wishlist",
      { "productId": productId }
    )
  }


  GetLoggedUserWishlist(): Observable<any> {
    return this.httpClient.get("https://ecommerce.routemisr.com/api/v1/wishlist")
  }


  RemoveProductFromWishlist(productId: String): Observable<any> {
    return this.httpClient.delete(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`)
  }

//* this fun get all products in wish list and notify wish_list_icon with num of produts 
  getWishlistItemsNumber() {
    this.GetLoggedUserWishlist().subscribe({
      next: (response) => {
        this.wishlistItemsNumSubject.next(response.count)
       
      }
    })
  }

 getWishlistProductsIds()
 {
   this.GetLoggedUserWishlist().subscribe({
      next:(response)=>{
        this.WishListProductsIdsSubj.next( response.data.map((curr: any)=>{return curr.id}))
      }
    })
 }

 }
