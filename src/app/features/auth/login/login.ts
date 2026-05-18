import { Component, inject, OnInit, AfterViewInit, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { environment } from '../../../../environments/environment';

declare var google: any;

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './login.html'
})
export class LoginComponent implements OnInit, AfterViewInit {
  private router = inject(Router);
  private authService = inject(AuthService);
  private ngZone = inject(NgZone);

  ngOnInit() {
    if (this.authService.isAuthenticated()) {
      this.redirectUser();
    }
  }

  ngAfterViewInit() {
    this.initializeGoogleSignIn();
  }

  initializeGoogleSignIn() {
    if (typeof google !== 'undefined') {
      google.accounts.id.initialize({
        client_id: environment.googleClientId,
        callback: (response: any) => {
          this.ngZone.run(() => {
            this.handleGoogleLogin(response);
          });
        }
      });
      
      google.accounts.id.renderButton(
        document.getElementById('google-btn'),
        { 
          theme: 'outline', 
          size: 'large', 
          width: 320, 
          shape: 'pill',
          text: 'signin_with',
          logo_alignment: 'left',
          locale: 'en',

        }
      );
    } else {
      // Library still loading, wait and retry
      setTimeout(() => this.initializeGoogleSignIn(), 300);
    }
  }

  async handleGoogleLogin(response: any) {
    if (!response.credential) return;
    
    try {
      const res = await fetch(environment.apiBaseUrl + '/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken: response.credential })
      });
      
      if (!res.ok) throw new Error('Verification failed');
      
      const data = await res.json();
      this.authService.setSession(data.user, data.token);
      this.redirectUser();
    } catch (err) {
      console.error('Auth error:', err);
    }
  }

  redirectUser() {
    const user = this.authService.currentUser();
    if (user?.role === 'CUSTOMER') this.router.navigate(['/customer/fleet']);
    else if (user?.role === 'DRIVER') this.router.navigate(['/driver/schedule']);
    else if (user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN') this.router.navigate(['/admin']);
    else this.router.navigate(['/']);
  }
}