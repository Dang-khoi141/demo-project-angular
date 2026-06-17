import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private http = inject(HttpClient);

  private apiUrl = environment.apiUrl;

  getUsers() {
    return this.http.get(
      `${this.apiUrl}/users`
    );
  }

  getUserById(id: string) {
    return this.http.get(
      `${this.apiUrl}/users/${id}`
    );
  }

  createUser(data: any) {
    return this.http.post(
      `${this.apiUrl}/users`,
      data
    );
  }

  updateUser(id: string, data: any) {
    return this.http.patch(
      `${this.apiUrl}/users/${id}`,
      data
    );
  }

  deleteUser(id: string) {
    return this.http.delete(
      `${this.apiUrl}/users/${id}`
    );
  }
}