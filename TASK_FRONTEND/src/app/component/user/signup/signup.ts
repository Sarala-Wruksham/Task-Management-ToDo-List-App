import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class Signup {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirm: ['', [Validators.required]]
  });

  submit(): void {
    const { name, email, password, confirm } = this.form.getRawValue();
    if (this.form.invalid || password !== confirm) {
      this.form.markAllAsTouched();
      this.toast.error('Please fix form errors');
      return;
    }
    const ok = this.auth.signup(email!, password!, name!);
    if (ok) {
      this.toast.success('Account created');
      this.router.navigateByUrl('/user/landingpage');
    } else {
      this.toast.error('Signup failed');
    }
  }
}


