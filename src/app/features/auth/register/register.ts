import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { MediaService } from '../../../core/services/media';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  registerForm: FormGroup;
  loading = false;
  uploadingAvatar = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private mediaService: MediaService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['CLIENT', Validators.required],
      avatarUrl: ['']
    });
  }

  onAvatarSelect(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    this.uploadingAvatar = true;
    this.mediaService.uploadImage(file).subscribe({
      next: (res) => {
        this.registerForm.patchValue({ avatarUrl: res.url });
        this.uploadingAvatar = false;
      },
      error: (err) => {
        this.errorMessage = err.message || 'Avatar upload failed.';
        this.uploadingAvatar = false;
      }
    });
  }

  onSubmit(): void {
    if (this.registerForm.invalid) return;
    this.loading = true;

    this.auth.register(this.registerForm.value).subscribe({
      next: (res) => {
        const dest = res.user.role === 'SELLER' ? '/seller/dashboard' : '/products';
        this.router.navigate([dest]);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Registration failed.';
        this.loading = false;
      }
    });
  }
}
