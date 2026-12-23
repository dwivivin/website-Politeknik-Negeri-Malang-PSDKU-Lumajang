import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  email = '';
  password = '';
  errorMsg = '';

  constructor(
    private auth: AuthService,
    private router: Router,
  ) {}

  doLogin() {
    const body = {
      email: this.email,
      password: this.password,
    };

    this.auth.login(body).subscribe({
      next: (res) => {
        this.auth.saveSession(res);

        setTimeout(() => {
          const role = (res?.role ?? res?.data?.role ?? '').toString().toLowerCase();
          if (role.includes('super_admin')) {
            this.router.navigate(['/admin/dashboard']);
            return;
          } else if (role.includes('admin_prodi')) {
            this.router.navigate(['/admin/dashboard']);
            return;
          } else if (role.includes('admin_kemahasiswaan')) {
            this.router.navigate(['/admin/dashboard']);
            return;
          } else if (role.includes('admin_manajerial')) {
            this.router.navigate(['/admin/dashboard']);
            return;
          }
        }, 0);
      },
      error: (err) => {
        // Handle different error response formats
        if (typeof err.error === 'string') {
          this.errorMsg = err.error;
        } else if (err.error?.message) {
          this.errorMsg = 'Login gagal. Periksa email dan password Anda.';
        } else if (err.status === 0) {
          this.errorMsg = 'tes';
        } else {
          this.errorMsg = 'Login gagal. Periksa email dan password Anda.';
        }
      },
    });
  }

  showPassword = false;
}
