import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../../../core/services/product.service';
import { Product } from '../../../../core/models/product.interface';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-featured-products',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './featured-products.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(8px)' }),
        animate('400ms cubic-bezier(.2,.8,.2,1)', style({ opacity: 1, transform: 'none' }))
      ])
    ]),
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(.98)' }),
        animate('350ms ease-out', style({ opacity: 1, transform: 'none' }))
      ])
    ]),
    trigger('staggerChildren', [
      transition(':enter', [])
    ])
  ]
})
export class FeaturedProductsComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  featuredProducts: Product[] = [];

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadFeaturedProducts();
  }

  loadFeaturedProducts() {
    this.loading = true;
    this.productService.getProducts().subscribe({
      next: (data) => {
        // console.log('Featured products response:', data, 'isArray:', Array.isArray(data));
        const products = Array.isArray(data) ? data : [];
        this.products = products;
        if (!Array.isArray(this.products)) {
          console.warn('FeaturedProductsComponent: products is not an array', this.products);
          this.featuredProducts = [];
        } else {
          this.featuredProducts = this.products.slice(0, 10);
        }
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Failed to load featured products:', error);
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  getSafeImage(product: Product): string {
    const raw = (product && (product as any).image) || '';
    const str = typeof raw === 'string' ? raw.trim() : '';
    if (!str) return '/assets/placeholder.png';
    try {
      return encodeURI(str);
    } catch (e) {
      console.warn('getSafeImage: failed to encode image url', str, e);
      return '/assets/placeholder.png';
    }
  }

  onImgError(event: Event) {
    const img = event.target as HTMLImageElement | null;
    if (!img) return;

    if ((img.dataset && img.dataset['fallback']) === '1') return;
    if (img.dataset) img.dataset['fallback'] = '1';
    img.src = '/assets/placeholder.png';
    console.warn('Image failed to load, replaced with placeholder:', img.alt || img.src);
  }
}