import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/api/api.service';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bookings.html'
})
export class BookingsComponent implements OnInit {
  private api = inject(ApiService);
  private auth = inject(AuthService);
  
  bookings: any[] = [];
  filteredBookings: any[] = [];
  
  // Payment Modal State
  paymentModalVisible = false;
  isProcessing = false;
  isSuccess = false;
  selectedBooking: any = null;
  paymentType = '';
  paymentAmount = 0;

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    const user = this.auth.currentUser();
    if(user) {
      this.api.getMyBookings(user.userId).subscribe(res => { this.bookings = res; this.filteredBookings = res; });
    }
  }

  cancel(id: string) {
    if(confirm('Cancel this booking?')) {
      this.api.cancelBooking(id).subscribe(() => this.loadData());
    }
  }

  openPayment(booking: any, type: string) {
    this.selectedBooking = booking;
    this.paymentType = type;
    this.paymentAmount = type === 'DEPOSIT' ? booking.totalPrice * 0.2 : booking.balanceDue;
    this.isProcessing = false;
    this.isSuccess = false;
    this.paymentModalVisible = true;
  }

  processPayment() {
    this.isProcessing = true;
    const data = { bookingId: this.selectedBooking.bookingId, paymentMethod: 'ONLINE', amount: this.paymentAmount };
    
    const request = this.paymentType === 'DEPOSIT' ? this.api.payDeposit(data) : this.api.payBalance(data);
    
    // Simulate network delay
    setTimeout(() => {
      request.subscribe({
        next: () => {
          this.isProcessing = false;
          this.isSuccess = true;
          this.loadData();
        },
        error: () => {
          alert('Payment Failed');
          this.paymentModalVisible = false;
        }
      });
    }, 1500);
  }

  closePayment() {
    this.paymentModalVisible = false;
  }
  filterByStatus(status: string) { if(!status) this.filteredBookings = this.bookings; else this.filteredBookings = this.bookings.filter(b => b.bookingStatus.includes(status)); }
}