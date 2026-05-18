import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/api/api.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html'
})
export class AdminDashboardComponent implements OnInit {
  private api = inject(ApiService);
  activeTab = 'fleet';
  currentFleetStatus = 'Available';
  
  cars: any[] = [];
  filteredCars: any[] = [];
  fuelTypes: string[] = [];
  bookings: any[] = [];
  filteredBookings: any[] = [];
  activeUsers: any[] = [];
  bannedUsers: any[] = [];
  currentRole = 'CUSTOMER';
  reports: any = null;

  ngOnInit() {
    this.loadCars('Available');
    this.api.getFuelTypes().subscribe(res => { this.fuelTypes = res; });
    this.loadBookings();
    this.loadUsers('CUSTOMER');
  }

  loadCars(status: string) {
    this.currentFleetStatus = status;
    this.api.getCarsByStatus(status).subscribe(res => { this.cars = res; this.filteredCars = res; });
  }

  addCar(e: Event) {
    e.preventDefault();
    const car = {
      brand: (document.getElementById('carBrand') as HTMLInputElement).value,
      model: (document.getElementById('carModel') as HTMLInputElement).value,
      seatingCapacity: +(document.getElementById('carSeats') as HTMLInputElement).value,
      transmission: (document.getElementById('carTrans') as HTMLSelectElement).value,
      fuelType: (document.getElementById('carFuel') as HTMLSelectElement).value,
      pricePerDay: +(document.getElementById('carPrice') as HTMLInputElement).value,
      quantity: +(document.getElementById('carQty') as HTMLInputElement).value,
      imageUrl: (document.getElementById('carImage') as HTMLInputElement).value,
      status: 'Available'
    };
    this.api.addCar(car).subscribe(() => { 
      alert('Car added'); 
      this.activeTab = 'fleet'; 
      this.loadCars('Available'); 
    });
  }

  disableCar(id: string) { this.api.disableCar(id).subscribe(() => this.loadCars('Available')); }
  enableCar(car: any) { this.api.enableCar(car.carId, {...car, status: 'Available'}).subscribe(() => this.loadCars('NOT_AVAILABLE')); }

  loadBookings() { this.api.getAllBookings().subscribe(res => { this.bookings = res; this.filteredBookings = res; }); }
  cancelBooking(id: string) { this.api.cancelBooking(id).subscribe(() => this.loadBookings()); }
  completeBooking(id: string, method: string) { this.api.completeBooking(id, method).subscribe(() => this.loadBookings()); }

  loadUsers(role: string) {
    this.currentRole = role;
    this.api.getUsersByRole(role).subscribe(res => {
      this.activeUsers = res.filter(u => !u.isBanned);
      this.bannedUsers = res.filter(u => u.isBanned);
    });
  }
  banUser(id: string) { this.api.banUser(id).subscribe(() => this.loadUsers(this.currentRole)); }
  unbanUser(id: string) { this.api.unbanUser(id).subscribe(() => this.loadUsers(this.currentRole)); }

  loadReports() { this.api.getReportSummary().subscribe(res => this.reports = res); }

  filterFleetTrans(trans: string) {
    if(!trans) this.filteredCars = this.cars;
    else this.filteredCars = this.cars.filter(c => c.transmission === trans);
  }

  filterAdminBookings(status: string) {
    if(!status) this.filteredBookings = this.bookings;
    else this.filteredBookings = this.bookings.filter(b => b.bookingStatus.includes(status));
  }
}