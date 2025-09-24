import { WishlistService } from './../../services/wishlist.service';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { __values } from 'tslib';
import { CartService } from '../../services/cart.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit, OnDestroy {
  constructor(private authService: AuthService, private cartService: CartService, private wishlistService: WishlistService) { }


  cartItemsQuantitySubjectSubscription!: Subscription
  isLoggedInSubscription!: Subscription
  UserNameSubjSubscription!: Subscription
  wishlistItemsNumSubjectSubscription!: Subscription
 
  isLoggedInUser!: boolean
  loggedInUserName!: string | null
  userCartItemsNumbers!: number
  userwishlistItemsNum!: number

  ngOnInit(): void {

    this.cartService.getUpdatedCartItemsNumbers()
    this.wishlistService.getWishlistItemsNumber()

    

    this.UserNameSubjSubscription = this.authService.userNameSubject.subscribe({
      next: (value) => {
        this.loggedInUserName = value
      }

    }
    )
    this.isLoggedInSubscription = this.authService.isLoggedIn.subscribe({
      next: (value) => { this.isLoggedInUser = value }
    })
    // ? get cart items munber every time navBar component is Reundered
    this.cartItemsQuantitySubjectSubscription = this.cartService.cartItemsQuantitySubject.subscribe({
      next: (value) => { this.userCartItemsNumbers = value }
    })
    // ? get wish list items munber every time navBar component is Reundered
    this.wishlistItemsNumSubjectSubscription = this.wishlistService.wishlistItemsNumSubject.subscribe({
      next:(value)=>{
        this.userwishlistItemsNum = value
      }
    })

  }


  logout() {
    this.authService.logout()
  }

  ngOnDestroy(): void {
    this.cartItemsQuantitySubjectSubscription?.unsubscribe()
    this.isLoggedInSubscription?.unsubscribe()
    this.isLoggedInSubscription?.unsubscribe()
    this.wishlistItemsNumSubjectSubscription?.unsubscribe()
  }
}
