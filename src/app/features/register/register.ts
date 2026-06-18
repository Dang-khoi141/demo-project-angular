import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { LucideAngularModule, Eye, EyeOff } from 'lucide-angular';
import { AuthService } from '../../core/services/auth.service';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, LucideAngularModule],
  templateUrl: './register.html'
})
export class RegisterComponent {

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  readonly Eye = Eye;
  readonly EyeOff = EyeOff;

  formData = {
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  };

  errors: Record<string, string> = {};

  showPassword = false;
  showConfirmPassword = false;
  loading = false;

  handleChange(field: string, value: string): void {
    this.formData = { ...this.formData, [field]: value };

    if (this.errors[field]) {
      const newErrors = { ...this.errors };
      delete newErrors[field];
      this.errors = newErrors;
    }
  }

  validate(): boolean {
    const newErrors: Record<string, string> = {};

    if (!this.formData.name.trim()) {
      newErrors['name'] = 'Vui lòng nhập họ tên';
    }

    if (!this.formData.email.trim()) {
      newErrors['email'] = 'Vui lòng nhập email';
    } else if (!/^\S+@\S+\.\S+$/.test(this.formData.email)) {
      newErrors['email'] = 'Email không hợp lệ';
    }

    if (!this.formData.phone.trim()) {
      newErrors['phone'] = 'Vui lòng nhập số điện thoại';
    }

    if (!this.formData.password) {
      newErrors['password'] = 'Vui lòng nhập mật khẩu';
    } else if (this.formData.password.length < 6) {
      newErrors['password'] = 'Mật khẩu phải có ít nhất 6 ký tự';
    }

    if (this.formData.confirmPassword !== this.formData.password) {
      newErrors['confirmPassword'] = 'Mật khẩu xác nhận không khớp';
    }

    this.errors = newErrors;
    return Object.keys(newErrors).length === 0;
  }

  // Gửi OTP, sau đó điều hướng sang trang verify-otp
  // (trang đó sẽ gọi authService.register() với otp người dùng nhập)
  handleSubmit(): void {
    if (!this.validate()) return;

    this.loading = true;

    this.authService.sendOtp(this.formData.email).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/verify-otp'], {
          state: { registerData: this.formData } // truyền data sang trang verify
        });
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        console.error('Send OTP error:', err);
        this.errors = { ...this.errors, email: 'Gửi OTP thất bại, vui lòng thử lại' };
      }
    });
  }
}