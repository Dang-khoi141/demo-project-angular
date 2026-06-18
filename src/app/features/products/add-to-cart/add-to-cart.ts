import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Product } from '../../../core/models/product.interface';
import { CartService } from '../../../core/services/cart.service';
import { AuthService } from '../../../core/services/auth.service';


@Component({
  selector: 'app-add-to-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './add-to-cart.html'
})
export class AddToCartComponent {
  @Input({ required: true }) product!: Product;

  quantity = 1;

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  decrease(): void {
    this.quantity = Math.max(1, this.quantity - 1);
  }

  increase(): void {
    this.quantity++;
  }

  handleAdd(): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    if (!this.product.id) return;

    this.cartService.addToCart(this.product.id, this.quantity).subscribe({
      next: (result) => {
        if (result) {
          this.toastr.success('Sản phẩm đã được thêm vào giỏ hàng');
        } else {
          this.toastr.error('Không thể thêm vào giỏ hàng, vui lòng thử lại');
        }
      },
      error: () => {
        this.toastr.error('Không thể thêm vào giỏ hàng, vui lòng thử lại');
      }
    });
  }
}