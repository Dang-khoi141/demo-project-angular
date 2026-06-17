import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getCartItems() {
    return this.http.get(
      `${this.apiUrl}/cart`
    );
  }

  addToCart(data: any) {
    return this.http.post(
      `${this.apiUrl}/cart`,
      data
    );
  }

  updateCartItem(id: string, data: any) {
    return this.http.patch(
      `${this.apiUrl}/cart/${id}`,
      data
    );
  }

  removeCartItem(id: string) {
    return this.http.delete(
      `${this.apiUrl}/cart/${id}`
    );
  }
}
