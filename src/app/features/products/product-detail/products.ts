import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../../core/models/product.interface';
import { ProductService } from '../../../core/services/product.service';
import { ProductGalleryComponent } from '../product-gallery/product-gallery';
import { ProductInfoComponent } from '../product-info/product-info';
import { AddToCartComponent } from '../add-to-cart/add-to-cart';
import { ProductTabsComponent } from '../product-tab/product-tab';
import { HeaderComponent } from '../../../shared/components/landing-page/header/header';



@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [
    CommonModule,
    ProductGalleryComponent,
    ProductInfoComponent,
    AddToCartComponent,
    ProductTabsComponent,
    HeaderComponent
],
  templateUrl: './products.html'
})
export class ProductDetailComponent implements OnInit {
  @Input() id!: string;

  product: Product | null = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    // Lấy id từ route param nếu không truyền vào trực tiếp qua @Input
    const routeId = this.route.snapshot.paramMap.get('id');
    const productId = this.id || routeId;

    if (!productId) {
      this.loading = false;
      return;
    }

    this.fetchProduct(productId);
  }

  fetchProduct(id: string): void {
    this.productService.getProductById(id).subscribe({
      next: (data) => {
              console.log('Product data:', data);
        this.product = data;
        this.loading = false;
      },
      error: () => {
        this.product = null;
        this.loading = false;
      }
    });
  }
} 