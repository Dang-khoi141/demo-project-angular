import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Address } from '../models/address.interface';

@Injectable({
  providedIn: 'root',
})
export class AddressService {

  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getAddresses() {
    return this.http.get<Address[]>(
      `${this.apiUrl}/addresses`
    );
  }

  getDefaultAddress() {
    return this.http.get<Address>(
      `${this.apiUrl}/addresses/default`
    );
  }

  getAddressById(id: string) {
    return this.http.get<Address>(
      `${this.apiUrl}/addresses/${id}`
    );
  }

  createAddress(data: any) {
    return this.http.post<Address>(
      `${this.apiUrl}/addresses`,
      data
    );
  }

  updateAddress(id: string, data: any) {
    return this.http.patch<Address>(
      `${this.apiUrl}/addresses/${id}`,
      data
    );
  }

  deleteAddress(id: string) {
    return this.http.delete(
      `${this.apiUrl}/addresses/${id}`
    );
  }

  setDefaultAddress(id: string) {
    return this.http.patch(
      `${this.apiUrl}/addresses/${id}/default`,
      {}
    );
  }
}