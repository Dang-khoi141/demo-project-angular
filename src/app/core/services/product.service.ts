import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Product } from '../models/product.interface';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getProducts(): Observable<Product[]> {
    return this.http.get<unknown>(`${this.apiUrl}/products`).pipe(
      map((response) => {
        if (Array.isArray(response)) {
          return response as Product[];
        }
        if (response && typeof response === 'object') {
          const typed = response as { data?: Product[]; products?: Product[] };
          return typed.data ?? typed.products ?? [];
        }
        return [];
      }),
      catchError((error) => {
        console.error('ProductService.getProducts error:', error);
        return of([]);
      })
    );
  }

  createProduct(data: any) {
    return this.http.post(
      `${this.apiUrl}/products`,
      data
    );
  }

  updateProduct(id: string, data: any) {
    return this.http.patch(
      `${this.apiUrl}/products/${id}`,
      data
    );
  }

  deleteProduct(id: string) {
    return this.http.delete(
      `${this.apiUrl}/products/${id}`
    );
  }
 searchProducts(keyword: string): Observable<Product[]> {
  return this.http.get<unknown>(`${this.apiUrl}/products/search?search=${keyword}`).pipe(
    map((response) => {
      if (Array.isArray(response)) return response as Product[];
      if (response && typeof response === 'object') {
        const typed = response as { data?: Product[]; products?: Product[] };
        return typed.data ?? typed.products ?? [];
      }
      return [];
    }),
    catchError(() => of([]))
    );
  }
  getProductById(id: string): Observable<Product | null> {
  return this.http.get<unknown>(`${this.apiUrl}/products/${id}`).pipe(
    map((response) => {
      if (response && typeof response === 'object' && 'data' in response) {
        return (response as { data: Product }).data;
      }
      return response as Product;
    }),
    catchError((error) => {
      console.error('ProductService.getProductById error:', error);
      return of(null);
    })
  );
}
}
