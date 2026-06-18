import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface RegisterPayload {
  name: string;
  email: string;
  phone: string;
  password: string;
  otp: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface RegisterResponse {
  message: string;
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
}

const ACCESS_TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // =========================
  // SEND OTP
  // =========================

 sendOtp(email: string): Observable<{ message: string }> {
  return this.http.post<{ message: string }>(
    `${this.apiUrl}/otp/register`,
    { email }
  );
}

  // =========================
  // REGISTER
  // =========================

  register(data: RegisterPayload): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>(
      `${this.apiUrl}/auth/register`,
      data
    );
  }

  // =========================
  // LOGIN
  // =========================

  login(data: LoginPayload): Observable<AuthTokens> {
    return this.http.post<AuthTokens>(
      `${this.apiUrl}/auth/login`,
      data
    ).pipe(
      tap((tokens) => this.saveTokens(tokens))
    );
  }

  // =========================
  // REFRESH TOKEN
  // =========================

  refreshTokens(): Observable<AuthTokens> {
    const refreshToken = this.getRefreshToken();

    return this.http.post<AuthTokens>(
      `${this.apiUrl}/auth/refresh`,
      { refreshToken }
    ).pipe(
      tap((tokens) => this.saveTokens(tokens))
    );
  }

  // =========================
  // RESET PASSWORD
  // =========================

 resetPassword(data: { email: string; otp: string; newPassword: string }): Observable<{ message: string }> {
  return this.http.post<{ message: string }>(
    `${this.apiUrl}/otp/reset-password`,
    data
  );
}

  // =========================
  // TOKEN STORAGE
  // =========================

  saveTokens(tokens: AuthTokens): void {
    localStorage.setItem(ACCESS_TOKEN_KEY, tokens.accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
  }

  getAccessToken(): string | null {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getAccessToken();
  }

  logout(): void {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  }
}