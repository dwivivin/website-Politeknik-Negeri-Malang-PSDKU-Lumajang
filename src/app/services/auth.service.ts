import { Injectable, Inject, PLATFORM_ID, NgZone } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  env = environment;
  private logoutTimer: number | null = null;

  private isBrowser: boolean;

  constructor(
    private http: HttpClient,
    private router: Router,
    @Inject(PLATFORM_ID) platformId: Object,
    private ngZone: NgZone,
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
    if (this.isBrowser) {
      this.restoreSession();
    }
  }

  login(data: any): Observable<any> {
    return this.http.post(`${this.env.apiUrl}/auth/login`, data);
  }

  logoutBackend(idDosen: number): Observable<any> {
    return this.http.post(`${this.env.apiUrl}/auth/logout`, { id: idDosen });
  }

  saveSession(res: any) {
    if (this.isBrowser) {
      const token = res?.accessToken ?? res?.token ?? res?.data?.token ?? null;
      const expiresIn = res?.expiresIn ?? res?.data?.expiresIn ?? null;
      const user =
        res?.data ??
        (res
          ? {
              id_user: res.id_user ?? res?.data?.id_user ?? null,
              nama: res.nama ?? res?.data?.nama ?? null,
              email: res.email ?? res?.data?.email ?? null,
              role: res?.role ?? res?.data?.role ?? null,
              foto: res?.foto,
            }
          : null);
      if (user?.role) {
        localStorage.setItem('role', user.role);
      }

      localStorage.setItem('userSession', 'true');
      if (token) {
        localStorage.setItem('token', token);
      }
      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
      }

      if (expiresIn) {
        const expireAt = Date.now() + Number(expiresIn);
        localStorage.setItem('tokenExpireAt', String(expireAt));
        this.scheduleAutoLogout(expireAt - Date.now());
      }
    }
  }

  setToken(token: string) {
    if (this.isBrowser) {
      localStorage.setItem('token', token);
    }
  }

  getToken(): string | null {
    if (this.isBrowser) {
      if (this.isTokenExpired()) {
        this.clearSession();
        return null;
      }
      return localStorage.getItem('token');
    }
    return null;
  }

  isLoggedIn(): boolean {
    if (this.isBrowser) {
      return !!localStorage.getItem('token') && !this.isTokenExpired();
    }
    return false;
  }

  getLoggedInUser() {
    if (this.isBrowser) {
      const user = localStorage.getItem('user');
      return user ? JSON.parse(user) : null;
    }
    return null;
  }

  getRole() {
    if (this.isBrowser) {
      return localStorage.getItem('role');
    }
    return null;
  }

  clearSession() {
    if (this.isBrowser) {
      localStorage.removeItem('userSession');
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('role');
      localStorage.removeItem('id');
      localStorage.removeItem('tokenExpireAt');
      this.clearLogoutTimer();
    }
  }

  logoutFrontend() {
    if (this.isBrowser) {
      this.clearSession();
      this.router.navigate(['/login']);
    }
  }

  logout() {
    if (this.isBrowser) {
      const id = localStorage.getItem('id');
      if (id) {
        this.logoutBackend(Number(id)).subscribe({
          next: () => this.logoutFrontend(),
          error: () => this.logoutFrontend(),
        });
      } else {
        this.logoutFrontend();
      }
    }
  }

  private scheduleAutoLogout(remainingMs: number) {
    this.clearLogoutTimer();
    if (remainingMs <= 0) {
      this.logoutFrontend();
      return;
    }
    this.ngZone.runOutsideAngular(() => {
      this.logoutTimer = window.setTimeout(() => {
        this.ngZone.run(() => {
          this.logoutFrontend();
        });
      }, remainingMs);
    });
  }

  private clearLogoutTimer() {
    if (this.logoutTimer !== null) {
      clearTimeout(this.logoutTimer);
      this.logoutTimer = null;
    }
  }

  private isTokenExpired(): boolean {
    if (!this.isBrowser) {
      return true;
    }
    const expireAt = localStorage.getItem('tokenExpireAt');
    if (!expireAt) {
      return false;
    }
    return Date.now() >= Number(expireAt);
  }

  private restoreSession() {
    const expireAt = localStorage.getItem('tokenExpireAt');
    if (!expireAt) {
      return;
    }
    const remainingMs = Number(expireAt) - Date.now();
    if (remainingMs <= 0) {
      this.clearSession();
      return;
    }
    this.scheduleAutoLogout(remainingMs);
  }
}
