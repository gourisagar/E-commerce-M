import { Routes } from '@angular/router';
import { Category } from './category/category';
import { Account } from './account/account';
import { Wishlist } from './wishlist/wishlist';
import { Cart } from './cart/cart';
import { Home } from './home/home';

export const routes: Routes = [
  { path: 'category/:type', component: Category},
  {path: 'account', component: Account},
  {path: 'wishlist', component: Wishlist},
  {path: 'cart', component: Cart},
  // {path: '', redirectTo: 'home', pathMatch: 'full' }
  // { path: '', component: Home }
];
