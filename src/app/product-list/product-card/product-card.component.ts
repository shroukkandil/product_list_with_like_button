import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html'
})
export class ProductCardComponent {
  @Input() product: any; // Parent → Child

  @Output() likeEvent = new EventEmitter<number>(); // Child → Parent

  likeProduct() {
    this.likeEvent.emit(this.product.id); // send product id to parent
  }
}

