import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AddressService } from '../../../../core/services/address.service';
import { ProductService } from '../../../../core/services/product.service';
import { Address } from '../../../../core/models/address.interface';
import { Product } from '../../../../core/models/product.interface';
import {
  LucideAngularModule,
  MapPin,
  Search,
  User,
  Menu,
  X,
  ShoppingCart,
  ChevronDown,
  Plus
} from 'lucide-angular';



@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    LucideAngularModule
  ],
  templateUrl: './header.html'
})
export class HeaderComponent implements OnInit {

  constructor(
    private router: Router,
    private addressService: AddressService,
    private productService: ProductService
  ) {}

  // ========= UI =========

  openCart = false;
  openMenu = false;
  openMobileMenu = false;
  openLocationMenu = false;
  openAddressModal = false;

  // ========= Search =========

  searchQuery = '';
  searchResults: Product[] = [];
  showSearchResults = false;
  isSearching = false;

  // ========= Address =========

  addresses: Address[] = [];
  defaultAddress: Address | null = null;

  // ========= Auth =========

  session: any = null;

  // ========= Cart =========

  cart: any[] = [];

  ngOnInit(): void {
    this.loadDefaultAddress();
    this.loadAddresses();
  }

  // =========================
  // ADDRESS
  // =========================

loadAddresses(): void {
  this.addressService.getAddresses()
    .subscribe({
      next: (res) => {
        this.addresses = res;
      },
      error: (err) => {
        console.error(err);
      }
    });
}

  loadDefaultAddress(): void {
    this.addressService.getDefaultAddress()
      .subscribe({
        next: (res) => {
          this.defaultAddress = res;
        }
      });
  }

  handleSetDefault(id: string): void {
    this.addressService
      .setDefaultAddress(id)
      .subscribe(() => {
        this.loadAddresses();
        this.loadDefaultAddress();
      });
  }

  handleDeleteAddressClick(id: string): void {
    this.addressService
      .deleteAddress(id)
      .subscribe(() => {
        this.loadAddresses();
      });
  }

  openNewAddress(): void {
    this.openAddressModal = true;
  }


  onSearchInput(event: Event): void {

    const value =
      (event.target as HTMLInputElement).value;

    this.searchQuery = value;

    if (value.length < 2) {
      this.searchResults = [];
      this.showSearchResults = false;
      return;
    }

    this.searchProducts(value);
  }

  searchProducts(keyword: string): void {
  this.isSearching = true;

  this.productService
    .searchProducts(keyword)
    .subscribe({
      next: (res) => {
        this.searchResults = res as Product[]; 
        this.showSearchResults = true;
        this.isSearching = false;
      },
      error: () => {
        this.isSearching = false;
      }
    });
}

  handleSearchSubmit(): void {

    if (!this.searchQuery.trim()) return;

    this.router.navigate(
      ['/search'],
      {
        queryParams: {
          q: this.searchQuery
        }
      }
    );

    this.showSearchResults = false;
  }

  handleProductClick(id: string): void {
    this.router.navigate(['/products', id]);
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.searchResults = [];
    this.showSearchResults = false;
  }



  toggleMenu(): void {
    this.openMenu = !this.openMenu;
  }

  handleOpenLocationClick(): void {
    this.openLocationMenu =
      !this.openLocationMenu;
  }

  handleCartClick(): void {
    this.openCart = true;
  }

  handleLogout(): void {

    localStorage.removeItem('token');

    this.router.navigate(['/login']);
  }

  handleLogoutMobile(): void {
    this.handleLogout();
    this.openMobileMenu = false;
  }

  handleOpenLocationMobile(): void {
    this.openLocationMenu = true;
  }

  closeCart(): void {
    this.openCart = false;
  }

  // =========================
  // UTIL
  // =========================

  formatPrice(price: number): string {
    return new Intl.NumberFormat('vi-VN')
      .format(price);
  }
  readonly MapPin = MapPin;
  readonly Search = Search;
  readonly User = User;
  readonly Menu = Menu;
  readonly X = X;
  readonly ShoppingCart = ShoppingCart;
  readonly ChevronDown = ChevronDown;
  readonly Plus = Plus;
}