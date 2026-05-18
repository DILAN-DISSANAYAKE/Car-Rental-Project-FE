import { Routes } from '@angular/router';
import { authGuard, roleGuard } from './core/auth/auth.guard';
import { LandingComponent } from './features/landing/landing';
import { LoginComponent } from './features/auth/login/login';
import { FleetComponent } from './features/customer/fleet/fleet';
import { BookingsComponent } from './features/customer/bookings/bookings';
import { BookingFormComponent } from './features/customer/booking-form/booking-form';
import { MyScheduleComponent } from './features/driver/my-schedule';
import { AdminDashboardComponent } from './features/admin/admin-dashboard';
import { AdminUsersComponent } from './features/admin/users/admin-users';
import { AdminReportsComponent } from './features/admin/reports/admin-reports';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'login', component: LoginComponent },
  { 
    path: 'customer', 
    canActivate: [authGuard, roleGuard('CUSTOMER')],
    children: [
      { path: 'fleet', component: FleetComponent },
      { path: 'book', component: BookingFormComponent },
      { path: 'bookings', component: BookingsComponent },
      { path: '', redirectTo: 'fleet', pathMatch: 'full' }
    ]
  },
  {
    path: 'driver',
    canActivate: [authGuard, roleGuard('DRIVER')],
    children: [
      { path: 'schedule', component: MyScheduleComponent },
      { path: '', redirectTo: 'schedule', pathMatch: 'full' }
    ]
  },
  { 
    path: 'admin', 
    canActivate: [authGuard, roleGuard('ADMIN')],
    children: [
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'users', component: AdminUsersComponent },
      { path: 'reports', component: AdminReportsComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: '' }
];