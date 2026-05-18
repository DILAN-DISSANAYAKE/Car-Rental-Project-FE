import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/api/api.service';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-my-schedule',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-schedule.html'
})
export class MyScheduleComponent implements OnInit {
  private api = inject(ApiService);
  private auth = inject(AuthService);
  
  bookings: any[] = [];

  ngOnInit() {
    const user = this.auth.currentUser();
    if(user) {
      this.api.getDriverBookings(user.userId).subscribe(res => {
        // Filter out cancelled bookings so the driver only sees active jobs
        this.bookings = res.filter(b => b.bookingStatus !== 'CANCELLED');
      });
    }
  }
}