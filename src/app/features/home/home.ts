import { Component } from '@angular/core';

import { HeaderComponent } from '../../shared/components/landing-page/header/header';
import { FooterComponent } from '../../shared/components/landing-page/footer/footer';

import { FeaturedProductsComponent } from '../../shared/components/landing-page/featured-products/featured-products';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeaderComponent,
    FooterComponent,
    FeaturedProductsComponent
  ],
  templateUrl: './home.html'
})
export class HomeComponent {}