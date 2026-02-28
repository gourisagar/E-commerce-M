import { CommonModule, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CartService } from '../cart-service';


@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, NgIf, FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {


  constructor(public cart: CartService) {}

// items: any[] = [];

// constructor(private cartService: CartService) {
//   this.items = this.cartService.getCartItem();
// }


}
