import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Banner } from '../models/banner.interface';


@Injectable({
  providedIn: 'root'
})
export class BannerService {
  private apiUrl = '/api/banners';

  constructor(private http: HttpClient) {}

  getHeroSliderBanners(): Observable<Banner[]> {
    return this.http.get<Banner[]>(`${this.apiUrl}/hero-slider`);
  }

  trackBannerView(bannerId: string): void {
    this.http.post(`${this.apiUrl}/track/view`, { bannerId }).subscribe();
  }

  trackBannerClick(bannerId: string): void {
    this.http.post(`${this.apiUrl}/track/click`, { bannerId }).subscribe();
  }
}