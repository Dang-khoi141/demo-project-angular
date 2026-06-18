import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-gallery.html'
})
export class ProductGalleryComponent {
  @Input() image?: string;
  @Input({ required: true }) name!: string;
}