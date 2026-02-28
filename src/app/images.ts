import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Images {
  
image = [
  {img: 'for1.jpg', category: 'furniture', price: 999, isInCart: false, isLiked: false},
  {img: 'for2.jpg', category: 'furniture', price: 299, isInCart: false, isLiked: false },
  {img: 'for3.jpg', category: 'furniture', price: 299, isInCart: false, isLiked: false},
  {img: 'for4.jpg', category: 'furniture', price: 299, isInCart: false, isLiked: false},
  {img: 'for5.jpg', category: 'furniture', price: 299, isInCart: false, isLiked: false},


  {img: 'girl1.jpg', category: 'girls', price: 299, isInCart: false},
  {img: 'girl2.jpg', category: 'girls', price: 299, isInCart: false},
  {img: 'girl3.jpg', category: 'girls', price: 299, isInCart: false},
  {img: 'girl4.jpg', category: 'girls', price: 299, isInCart: false},
  {img: 'girl5.jpg', category: 'girls', price: 299, isInCart: false},
  {img: 'girl6.jpg', category: 'girls', price: 299, isInCart: false},


  {img: 'shirt1.jpg', category: 'boys', price: 299, isInCart: false},
  {img: 'shirt2.jpg', category: 'boys', price: 299, isInCart: false},
  {img: 'shirt3.jpg', category: 'boys', price: 299, isInCart: false},
  {img: 'shirt4.jpg', category: 'boys', price: 299, isInCart: false},
  {img: 'shirt7.jpg', category: 'boys', price: 299, isInCart: false},
  {img: 'shirt6.jpg', category: 'boys', price: 299, isInCart: false},

];


// getImagesByCategory(category: string) {
//   return this.image.filter(i => i.category === category);
// }  

getImages() {
  return this.image;
} 

// searchImage(searchText: string) {
//   return this.image.filter(i => i.category.toLowerCase().includes(searchText.toLowerCase()));
// }
  
}
