import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../core/models/product.interface';


@Component({
  selector: 'app-product-tabs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-tab.html'
})
export class ProductTabsComponent {
  @Input({ required: true }) product!: Product;

  active: 'description' | 'review' = 'description';

  setActive(tab: 'description' | 'review'): void {
    this.active = tab;
  }
}