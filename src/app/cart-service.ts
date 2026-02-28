import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  
//  private cartItems: any[] = [];

  // addToCart(item: any) {
  //   this.cartItems.push(item);
  // }

  cartItems = signal<any[]>([]);

  addToCart(product: any) {
    this.cartItems.update(items => [...items, product]);
  }


  getCartItem() {
    return this.cartItems;
  }

}
