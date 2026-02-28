import { CommonModule, NgIf, NgStyle } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { CartService } from '../cart-service';
import { AuthService } from '../auth-service';
import { Router } from '@angular/router';
import { Wishlist } from "../wishlist/wishlist";
import { WishlistService } from '../wishlist-service';


@Component({
  selector: 'app-home',
  imports: [NgStyle, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  constructor(public wishlist: WishlistService) {}

// constructor(public wishlist: Wishlist) {}

// addToCart(arg0: string) {
// throw new Error('Method not implemented.');
// }
//////
  // constructor( 
  //   private cart: CartService,
  //   private auth: AuthService,
  //   private router: Router
  // ){}

  // addToCart(item: any) {

  //   if (!this.auth.checkLogin()) {
  //     alert("You are not logged in");
  //     this.router.navigate(['/account']);
  //     return;
  //   }

  //   this.cart.addToCart(item);
  //   alert("Item Added to Cart");
  // }
/////////
    imgpath="front2.jpg";
    img1="fur.webp";
    img2="handbag.webp";
    img3="book.jpg";
    img4="snec.jpg";
    img5="travel.jpg";
    img6="homini.jpg";
    img7="camera.jpg";
    img8="bag.jpg";
    img9="hand.webp";
    img10="caseback.avif";
    img11="suit.webp";
    img12="watch.jpg";
    img13="shoe.jpg";
    img14="bottel.webp";
    img15="furniture.webp";
    img16="clothes.jpg";
    img17="perfume.jpg";
    img18="phone.jpg";
    img19="mackup.webp";
    img20="sneakers.jpg";
    image1="staples.png";
    image2="sprouts.png";
    image3="grocery.jpg";
    image4="Mollie.png";
    image5="sports.jpg";
    image6="count.png";
    image7="bev.png";
    image8="fre.jpg";
    image9="online.jpg";
    image10="delivery.jpg";


    deals = [
      // {img: 'for1.jpg', category: 'furniture', price: 299},
      // {img: 'for2.jpg', category: 'furniture', price: 299},
      {img: 'for3.jpg', category: 'furniture', price: 299},
      // {img: 'for4.jpg', category: 'furniture', price: 299},
      // {img: 'for5.jpg', category: 'furniture', price: 299},

      {img: 'girl1.jpg', category: 'girls', price: 399},
      {img: 'girl2.jpg', category: 'girls', price: 399},
      {img: 'girl3.jpg', category: 'girls', price: 399},
      // {img: 'girl4.jpg', category: 'girls', price: 399},
      // {img: 'girl5.jpg', category: 'girls', price: 399},
      // {img: 'girl6.jpg', category: 'girls', price: 399},

      {img: 'shirt1.jpg', category: 'boys', price: 199},
      {img: 'shirt2.jpg', category: 'boys', price: 199},
      {img: 'shirt3.jpg', category: 'boys', price: 199},
      // {img: 'shirt4.jpg', category: 'boys', price: 199},
      // {img: 'shirt5.jpg', category: 'boys', price: 199},

    ];

    @ViewChild('slider') slider!: ElementRef;

scrollLeft() {
  this.slider.nativeElement.scrollLeft -= 300;
}

scrollRight() {
  this.slider.nativeElement.scrollLeft += 300;
}


toggleWishlist(product: any) {
  if (this.wishlist.isInWishlist(product)) {
    this.wishlist.removeFromWishlist(product);
  } else {
    this.wishlist.addToWishlist(product);
  }
}

}