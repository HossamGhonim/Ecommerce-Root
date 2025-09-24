import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { CartResponse } from '../../interfaces/cart-response';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit , OnDestroy{

  cartServices= inject(CartService)
  
  cartQuantity!:number
  cartDetails:CartResponse | null = null 
  ClearCartSubscription!:Subscription
  updateCartProductQuantitySubscription!:Subscription
  DeleteProductFromCartSubscription!:Subscription
  getLoggedUserCartSubscription!:Subscription
  
    ngOnInit(): void {
      this.getLoggedUserCartSubscription = this.cartServices.getLoggedUserCart().subscribe({
        next:(response)=>{console.log(response);
          this.cartDetails= response 
        },
        error:(err)=>{console.log(err);
        }
      })
  }
  //? ========= ? fun for  dleating products from my cart ? ===========
  handleDeleteProductFromCart(id:string)
  {
   this.DeleteProductFromCartSubscription = this.cartServices.removeSpecificCartItem(id).subscribe({
      next:(response)=>{console.log(response);
        this.cartDetails=response
        this.cartServices.cartItemsQuantitySubject.next(response.numOfCartItems)
      },
      error:(err)=>{console.log(err);
      }
    })
  }
   //? ========= ? update number of every product in my cart ? ===========
  handleQuantityUpdated(id:string ,count:number)
   {
      this.updateCartProductQuantitySubscription = this.cartServices.updateCartProductQuantity(id ,count).subscribe({
        next:(response)=>{console.log(response);
          this.cartDetails=response
        },
        error:(err)=>{console.log(err);
        }
      })
  }
  // ?=>================== ? claer cart function ? ========================
  handleClearCart()
  {
    this.ClearCartSubscription=this.cartServices.clearUserCart().subscribe({
      next:(response)=>{console.log(response);
        this.cartDetails=null
        this.cartServices.cartItemsQuantitySubject.next(0)
      },
      error:(err)=>{console.log(err);
      }
    })
  }


  ngOnDestroy(): void {
    
      this.ClearCartSubscription?.unsubscribe()
    
    
      this.updateCartProductQuantitySubscription?.unsubscribe()
    
   
      this.DeleteProductFromCartSubscription?.unsubscribe()
    
   
       this.getLoggedUserCartSubscription?.unsubscribe()
    
      
     
      
     
  }

}
