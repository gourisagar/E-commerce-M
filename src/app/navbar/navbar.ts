import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from "@angular/router";
import { FormsModule } from '@angular/forms';
import { Images } from '../images';
import { CommonModule, NgIf } from '@angular/common';
import { AuthService } from '../auth-service';
import { CartService } from '../cart-service';
import { WishlistService } from '../wishlist-service';

@Component({
  selector: 'app-navbar',
  imports: [RouterOutlet, RouterLink, NgIf, CommonModule, FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  searchText = '';
  filteredImage: any[] = [];
  cartService: any;
img: any;
  allProducts: any;
  filteredProducts: any;
  productService: any;
item: any;
  // imageService: any;
  // allImage: any[] = [];

  constructor(private imageService: Images, private auth: AuthService, private router: Router, private cart: CartService, public wishlist: WishlistService) {}


// ngOnInit() {
//   this.allProducts = this.productService.getProducts();
//   this.filteredProducts = this.allProducts;
// }

// searchProduct(event: any) {
//   const value = event.target.value.toLowerCase();

//   this.filteredProducts = this.allProducts.filter((product: { name: string; }) =>
//     product.name.toLowerCase().includes(value)
//   );
// }



toggleWishlist(product: any) {

  if (this.wishlist.isInWishlist(product)) {
    this.wishlist.removeFromWishlist(product);
  } else {
    this.wishlist.addToWishlist(product);
  }
}




  // constructor(private auth: AuthService,private router: Router) {}


// loginUser() {
//   this.auth.login();
//   alert("Login Successful");
//   this.router.navigate(['/home']);
// }

  onSearch() {
    if(this.searchText.trim() === '') {
      this.filteredImage = [];
      return;
    }
    this.filteredImage = this.imageService
      .getImages()
      .filter(img =>
        img.category.toLowerCase().includes(this.searchText.toLowerCase())
      );

  }

clearSearch() {
  this.searchText = '';
  this.filteredImage = [];
}

// addToCart(img: any) {
//   this.cartService.addToCart(img);
//   img.isInCart = true;
// }

addToCart(img: any) {

    // 🔐 Login check
    if (!this.auth.checkLogin()) {
      alert("You are not logged in");
      this.router.navigate(['/account']);
      return;
    }

    if (img.isInCart) return;

    this.cart.addToCart(img);
    img.isInCart = true;

    alert("Item added to cart");
  }
 

  // constructor(private auth: AuthService,private router: Router) {}

loginUser() {
  this.auth.login();
  alert("Login Successful");
  this.router.navigate(['/home']);
}


isOpen = false;

}
