import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class WishlistService {
  
 wishlistItems = signal<any[]>([]);

 addToWishlist(product: any) {
  this.wishlistItems.update(item => [...item, product]);
 }

removeFromWishlist(product: any) {
  this.wishlistItems.update(item => item.filter(i => i !== product));
}

isInWishlist(product: any) {
  return this.wishlistItems().includes(product);
}

getWishlistItem(){
  return this.wishlistItems;
}

}
