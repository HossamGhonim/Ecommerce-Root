import { __values } from 'tslib';
import { CartService } from './../../services/cart.service';
import { Product } from './../../interfaces/product';
import {  Component, ElementRef, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { WishlistService } from '../../services/wishlist.service';


@Component({
  selector: 'app-product',

  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent implements OnDestroy, OnInit {
  constructor(private cartServices: CartService, private wishlistService: WishlistService) { }
 


  @Input({ required: true }) product!: Product

  

  isShowingMsg: boolean = false
  alertMsg!: string
  wishlistItems!: Product[]
  wishlistProductsIdsList: string[] = []
  @ViewChild("heartIcon") heratIcon!:ElementRef<HTMLElement>

  addProductToCartSubscrption!: Subscription
  addProductToWishlistSubscrption!: Subscription
  WishListProductsIdsSubjSubscrption!: Subscription
  RemoveProductFromWishlistSubjSubscrption!: Subscription

  ngOnInit(): void {
    //* subscribe to WishList_ProductsIds_Subject
   this.WishListProductsIdsSubjSubscrption = this.wishlistService.WishListProductsIdsSubj.subscribe({
      next:(values)=>{
        this.wishlistProductsIdsList = values
      }
    })
  }


//*************  (? Add_Product_Tocart ?) **************************
  handleAddToCart(id: string) {
    
    
    this.addProductToCartSubscrption = this.cartServices.addProductToCart(id).subscribe({
      next: (response) => {
      
        this.alertMsg = response.message
        this.isShowingMsg = true
        setInterval(() => { this.isShowingMsg = false }, 2000)
     
      },
      error: (err) => { console.log(err) }
    })

  }
//*************  (? handle_Adding_Or_Removing_Product_From_wishList ?) **************************
  handleAddingOrRemovingProductFromWL(id: string) {
console.log(this.heratIcon.nativeElement.style.color);
if (this.heratIcon.nativeElement.style.color == 'rgb(245, 70, 70)') {
  this.removeProductFromWishlist(id)
  
}
else if(this.heratIcon.nativeElement.style.color == 'rgb(185, 177, 177)')
{
   this.AddProductToWishlist(id)
}
  }
//*************  (? AddProductToWishlist ?) **************************
AddProductToWishlist(id: string)
{
  this.wishlistService.AddProductToWishlist(id).subscribe({
      next: (response) => {
        
        //* this fun get all products in wish list and notify wish_list_icon with num of produts 
        this.wishlistService.getWishlistItemsNumber()
        //* notify WishListProductsIdsSubj with ids of products in my wish_list
        this.wishlistService.WishListProductsIdsSubj.next(response.data)
        this.alertMsg = response.message
        this.isShowingMsg = true
        setInterval(() => { this.isShowingMsg = false }, 2000)
       


      },
    })
}
//*************  (? removeProductFromWishlis ?) **************************
removeProductFromWishlist(id : string)
{
    this.RemoveProductFromWishlistSubjSubscrption = this.wishlistService.RemoveProductFromWishlist(id).subscribe({
    next:(response)=>{
      //* this fun get all products in wish list and notify wish_list_icon with num of produts 
       this.wishlistService.getWishlistItemsNumber()
       //* notify WishListProductsIdsSubj with ids of products in my wish_list
       this.wishlistService.WishListProductsIdsSubj.next(response.data)
        this.alertMsg = "product removed successfuly from wish list"
        this.isShowingMsg = true
        setInterval(() => { this.isShowingMsg = false }, 2000)
       
    }
  })
}
//*************  (? checkIfPRoductInWishlist ?) **************************
  checkIfPRoductInWishlist(productId: string): boolean {
    return this.wishlistProductsIdsList.includes(productId)
}


//*************  (? unsubscription ?) **************************


  ngOnDestroy(): void {
    this.addProductToCartSubscrption?.unsubscribe()
    this.addProductToWishlistSubscrption?.unsubscribe()
    this.RemoveProductFromWishlistSubjSubscrption?.unsubscribe()
    this.WishListProductsIdsSubjSubscrption?.unsubscribe()
  }




}
