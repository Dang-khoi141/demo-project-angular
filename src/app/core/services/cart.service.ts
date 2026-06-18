// src/app/core/services/cart.service.ts
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, catchError, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AddToCartPayload, Cart, UpdateCartPayload } from '../models/cart.interface';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getMyCart(): Observable<Cart | null> {
    return this.http.get<Cart>(`${this.apiUrl}/cart`).pipe(
      catchError((error) => {
        console.error('CartService.getMyCart error:', error);
        return of(null);
      })
    );
  }

  addToCart(productId: string, quantity: number): Observable<Cart | null> {
    const payload: AddToCartPayload = { productId, quantity };
    return this.http.post<Cart>(`${this.apiUrl}/cart/add`, payload).pipe(
      catchError((error) => {
        console.error('CartService.addToCart error:', error);
        return of(null);
      })
    );
  }

  updateQuantity(productId: string, quantity: number): Observable<Cart | null> {
    const payload: UpdateCartPayload = { productId, quantity };
    return this.http.patch<Cart>(`${this.apiUrl}/cart/quantity`, payload).pipe(
      catchError((error) => {
        console.error('CartService.updateQuantity error:', error);
        return of(null);
      })
    );
  }

  removeItem(productId: string): Observable<Cart | null> {
    return this.http.delete<Cart>(`${this.apiUrl}/cart/items/${productId}`).pipe(
      catchError((error) => {
        console.error('CartService.removeItem error:', error);
        return of(null);
      })
    );
  }

  clearCart(): Observable<boolean> {
    return this.http.delete<boolean>(`${this.apiUrl}/cart/clear`).pipe(
      catchError((error) => {
        console.error('CartService.clearCart error:', error);
        return of(false);
      })
    );
  }
}