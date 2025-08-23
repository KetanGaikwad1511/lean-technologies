import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-forgot',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './forgot.component.html',
   styleUrls: ['./forgot.component.css']
})
export class ForgotComponent { 
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  form = this.fb.nonNullable.group({ email: ['', [Validators.required, Validators.email]] });
  msg = '';

  submit() {
    if (this.form.invalid) return;
    const email = this.form.value.email!.trim();
    this.auth.checkEmail(email).subscribe({
      next: (r) => r.exists && r.userId
        ? this.router.navigate(['/update-password'], { queryParams: { userId: r.userId } })
        : this.msg = 'Email not found',
      error: () => this.msg = 'Server error'
    });
  }
}
