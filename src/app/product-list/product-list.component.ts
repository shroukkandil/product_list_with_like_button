import { Component } from '@angular/core';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html'
})
export class ProductListComponent {
  products = [
    { id: 1, name: 'Laptop', likes: 0 },
    { id: 2, name: 'Phone', likes: 0 },
    { id: 3, name: 'Headphones', likes: 0 }
  ];

  onLiked(productId: number) {
    const product = this.products.find(p => p.id === productId);
    if (product) {
      product.likes++;
    }
  }
}

