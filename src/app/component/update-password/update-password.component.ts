import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, AbstractControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

function match(a: string, b: string) {
  return (group: AbstractControl) => {
    const x = group.get(a), y = group.get(b);
    if (x && y && x.value !== y.value) y.setErrors({ mismatch: true });
    return null;
  };
}

@Component({
  selector: 'app-update-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './update-password.component.html',
  styleUrls: ['./update-password.component.css']
})
export class UpdatePasswordComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private auth = inject(AuthService);

  userId = 0;
  form = this.fb.nonNullable.group({
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirm: ['', Validators.required]
  }, { validators: match('password', 'confirm') });
  msg = ''; ok = '';

  ngOnInit() {
    const id = this.route.snapshot.queryParamMap.get('userId');
    if (!id) this.msg = 'Missing user id';
    else this.userId = Number(id);
  }

  submit() {
    if (this.form.invalid || !this.userId) return;
    this.auth.updatePassword({ userId: this.userId, newPassword: this.form.value.password! })
      .subscribe({
        next: () => { this.ok = 'Updated'; setTimeout(() => this.router.navigate(['/forgot']), 800); },
        error: () => this.msg = 'Update failed'
      });
  }
}
