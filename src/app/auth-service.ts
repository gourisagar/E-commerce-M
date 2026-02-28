import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  
   isLoggedIn = signal(false);

   login() {
    this.isLoggedIn.set (true);
   }

  //  logout() {
  //   this.isLoggedIn = false;
  //  } 

  logout() {
    this.isLoggedIn.set(false);
  }


   checkLogin() {
    return this.isLoggedIn();
   }

}
