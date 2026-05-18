import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;

  private getHeaders() {
    const token = localStorage.getItem('jwt_token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': token ? 'Bearer ' + token : ''
    });
  }

  getCarsByStatus(status: string): Observable<any[]> { return this.http.get<any[]>(this.baseUrl + '/cars/status/' + status); }
  getFuelTypes(): Observable<string[]> { return this.http.get<string[]>(this.baseUrl + '/cars/fuel-types'); }
  addCar(car: any): Observable<any> { return this.http.post(this.baseUrl + '/cars', car, { headers: this.getHeaders() }); }
  disableCar(id: string): Observable<any> { return this.http.delete(this.baseUrl + '/cars/' + id, { headers: this.getHeaders() }); }
  enableCar(id: string, car: any): Observable<any> { return this.http.put(this.baseUrl + '/cars/' + id, car, { headers: this.getHeaders() }); }

  createBooking(data: any): Observable<any> { return this.http.post(this.baseUrl + '/bookings/create', data, { headers: this.getHeaders() }); }
  getMyBookings(id: string): Observable<any[]> { return this.http.get<any[]>(this.baseUrl + '/bookings/my/' + id, { headers: this.getHeaders() }); }
  getDriverBookings(id: string): Observable<any[]> { return this.http.get<any[]>(this.baseUrl + '/bookings/driver/' + id, { headers: this.getHeaders() }); }
  getAllBookings(): Observable<any[]> { return this.http.get<any[]>(this.baseUrl + '/bookings/all', { headers: this.getHeaders() }); }
  cancelBooking(id: string): Observable<any> { return this.http.post(this.baseUrl + '/bookings/' + id + '/cancel', {}, { headers: this.getHeaders() }); }
  completeBooking(id: string, method: string): Observable<any> { return this.http.post(this.baseUrl + '/bookings/' + id + '/complete?paymentMethod=' + method, {}, { headers: this.getHeaders() }); }

  payDeposit(data: any): Observable<any> { return this.http.post(this.baseUrl + '/payments/deposit', data, { headers: this.getHeaders() }); }
  payBalance(data: any): Observable<any> { return this.http.post(this.baseUrl + '/payments/balance', data, { headers: this.getHeaders() }); }

  verifyProfile(id: string, data: any): Observable<any> { return this.http.put(this.baseUrl + '/profiles/' + id, data, { headers: this.getHeaders() }); }
  getProfile(id: string): Observable<any> { return this.http.get(this.baseUrl + '/profiles/' + id, { headers: this.getHeaders() }); }
  confirmVerification(id: string): Observable<any> { return this.http.post(this.baseUrl + '/profiles/' + id + '/verify', {}, { headers: this.getHeaders() }); }

  getUsersByRole(role: string): Observable<any[]> { return this.http.get<any[]>(this.baseUrl + '/users/role/' + role, { headers: this.getHeaders() }); }
  banUser(id: string): Observable<any> { return this.http.patch(this.baseUrl + '/users/' + id + '/ban', {}, { headers: this.getHeaders() }); }
  unbanUser(id: string): Observable<any> { return this.http.patch(this.baseUrl + '/users/' + id + '/unban', {}, { headers: this.getHeaders() }); }

  getReportSummary(): Observable<any> { return this.http.get(this.baseUrl + '/reports/summary', { headers: this.getHeaders() }); }
}