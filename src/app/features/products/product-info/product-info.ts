import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../core/models/product.interface';
@Component({
  selector: 'app-product-info',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-info.html'
})
export class ProductInfoComponent {
  @Input({ required: true }) product!: Product;

  formatPrice(value: number): string {
    return value.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
  }

  get originalPrice(): number {
    return Number(this.product.price);
  }

  get discount(): number {
    return Number((this.product as any).discountPercentage || 0);
  }

  get finalPrice(): number {
    return this.originalPrice * (1 - this.discount / 100);
  }

  get hasDiscount(): boolean {
    return this.discount > 0;
  }
}