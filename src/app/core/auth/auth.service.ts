import { Injectable, signal, inject } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private router = inject(Router);
  
  currentUser = signal<any>(JSON.parse(localStorage.getItem('user_data') || 'null'));
  jwtToken = signal<string | null>(localStorage.getItem('jwt_token'));

  setSession(user: any, token: string) {
    this.currentUser.set(user);
    this.jwtToken.set(token);
    localStorage.setItem('user_data', JSON.stringify(user));
    localStorage.setItem('jwt_token', token);
  }

  logout() {
    this.currentUser.set(null);
    this.jwtToken.set(null);
    localStorage.removeItem('user_data');
    localStorage.removeItem('jwt_token');
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return !!this.jwtToken();
  }

  hasRole(role: string): boolean {
    const user = this.currentUser();
    if (!user) return false;
    if (role === 'ADMIN' && user.role === 'SUPER_ADMIN') return true;
    return user.role === role;
  }
}