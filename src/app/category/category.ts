import { NgFor, NgIf, TitleCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { Images } from '../images';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Wishlist } from '../wishlist/wishlist';
import { WishlistService } from '../wishlist-service';
import { CartService } from '../cart-service';

@Component({
  selector: 'app-category',
  imports: [NgIf, NgFor, FormsModule, TitleCasePipe],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category {
  
  categoryType: string = '';
  filteredImages: any[] = [];
  

  constructor(
    private route: ActivatedRoute,
    private imageService: Images,
    public wishlist: WishlistService,
    public cart: CartService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.categoryType = params['type'];

      this.filteredImages = this.imageService
        .getImages()
        .filter(img => img.category === this.categoryType);
    });
  }

  toggleWishlist(product: any) {

  if (this.wishlist.isInWishlist(product)) {
    this.wishlist.removeFromWishlist(product);
  } else {
    this.wishlist.addToWishlist(product);
  }
}


}


