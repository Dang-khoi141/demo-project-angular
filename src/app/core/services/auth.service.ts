import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

interface LoginFormTypes {
  email: string;
  password: string;
}

interface LoginResponse {
  success: boolean;
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = '/api/auth';

  constructor(private http: HttpClient) {}

  login(formData: LoginFormTypes): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, formData)
      .pipe(
        map(response => {
          // Store token in localStorage
          if (response.token) {
            localStorage.setItem('auth_token', response.token);
          }
          return response;
        })
      );
  }

  logout(): void {
    localStorage.removeItem('auth_token');
  }

  isAuthenticated(): boolean {
    const token = localStorage.getItem('auth_token');
    return token !== null;
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }
}