import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService, RegisterPayload } from '../../core/services/auth.service';


@Component({
  selector: 'app-verify-otp',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './verify-otp.html'
})
export class VerifyOtpComponent {
  otp = '';
  loading = false;
  errorMessage = '';
  registerData: any;

  constructor(
  private router: Router,
  private authService: AuthService,
  @Inject(PLATFORM_ID) private platformId: Object
) {
  if (isPlatformBrowser(this.platformId)) {
    this.registerData = history.state?.registerData;

    if (!this.registerData) {
      this.router.navigate(['/register']);
    }
  }
}

  handleVerify(): void {
  if (!this.otp.trim()) {
    this.errorMessage = 'Vui lòng nhập mã OTP';
    return;
  }

  this.loading = true;

  const { confirmPassword, ...rest } = this.registerData; // loại bỏ confirmPassword

  const payload: RegisterPayload = {
    ...rest,
    otp: this.otp
  };

  this.authService.register(payload).subscribe({
    next: () => {
      this.loading = false;
      this.router.navigate(['/login']);
    },
    error: (err: HttpErrorResponse) => {
      this.loading = false;
      this.errorMessage = 'Mã OTP không đúng hoặc đã hết hạn';
      console.error('Register error message:', err.error?.message);
    }
  });
}
}