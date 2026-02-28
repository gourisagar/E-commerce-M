import { Component } from '@angular/core';
import { WishlistService } from '../wishlist-service';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-wishlist',
  imports: [NgFor],
  templateUrl: './wishlist.html',
  styleUrl: './wishlist.css',
})
export class Wishlist {
removeFromWishlist(product: any) {
  throw new Error('Method not implemented.');
}
// addToWishlist(product: any) {
//   throw new Error('Method not implemented.');
// }
// item: any;

  
constructor(public wishlist: WishlistService) {}


}
