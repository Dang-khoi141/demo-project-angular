import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterModule } from '@angular/router';

import { AuthService } from '../../core/services/auth.service';

interface LoginFormTypes {
  email: string;
  password: string;
}

interface FormErrors {
  email: string;
  password: string;
}

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterModule],
  templateUrl: './login.html'
})
export class LoginPageComponent implements OnInit {
  formData: LoginFormTypes = {
    email: '',
    password: ''
  };
  
  errors: FormErrors = {
    email: '',
    password: ''
  };
  
  isLoading = false;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    // Initialize component
  }

  validateForm(): boolean {
    const newErrors: FormErrors = { email: '', password: '' };
    let isValid = true;

    if (!this.formData.email) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!this.isValidEmail(this.formData.email)) {
      newErrors.email = 'Email is invalid';
      isValid = false;
    }

    if (!this.formData.password) {
      newErrors.password = 'Password is required';
      isValid = false;
    }

    this.errors = newErrors;
    return isValid;
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /\S+@\S+\.\S+/;
    return emailRegex.test(email);
  }

  handleSubmit(event: Event) {
    event.preventDefault();
    
    if (this.validateForm()) {
      this.login();
    }
  }

  handleChange(event: Event, fieldName: 'email' | 'password') {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    
    this.formData = {
      ...this.formData,
      [fieldName]: value
    };

    // Clear error for this field
    if (this.errors[fieldName]) {
      this.errors = {
        ...this.errors,
        [fieldName]: ''
      };
    }
  }

  login() {
    this.isLoading = true;

    this.authService.login(this.formData).subscribe({
      next: (response) => {
        this.isLoading = false;
        // Navigate to home or dashboard
        this.router.navigate(['/']);
      },
      error: (error) => {
        this.isLoading = false;
        // Set error message
        this.errors.email = error.message || 'Login failed. Please try again.';
      }
    });
  }
}