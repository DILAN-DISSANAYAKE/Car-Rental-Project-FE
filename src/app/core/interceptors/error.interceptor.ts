import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { AuthService } from '../auth/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  
  return next(req).pipe(
    catchError((err) => {
      if (err.status === 401 || err.status === 403) {
        // Token is expired or invalid. Force logout to clear old data.
        console.warn('Authentication expired or invalid. Forcing logout.');
        authService.logout();
        alert('Your session has expired. Please log in again.');
      }
      return throwError(() => err);
    })
  );
};