import { Component, OnInit, inject, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../../core/api/api.service';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './booking-form.html'
})
export class BookingFormComponent implements OnInit {
  private api = inject(ApiService);
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private ngZone = inject(NgZone);

  selectedCarId: string | null = null;
  selectedCarName: string | null = null;
  showPremium = false;
  showVerification = false;
  showLicenseUpdate = false;

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['carId']) {
        this.selectedCarId = params['carId'];
        this.selectedCarName = params['carName'] || null;
      }
    });

    setTimeout(() => {
      const today = new Date().toISOString().split('T')[0];
      const start = document.getElementById('bookStartDate') as HTMLInputElement;
      if (start) start.value = today;
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const end = document.getElementById('bookEndDate') as HTMLInputElement;
      if (end) end.value = tomorrow.toISOString().split('T')[0];
    }, 100);
  }

  togglePremium() {
    const el = document.getElementById('bookWithDriver') as HTMLSelectElement;
    this.showPremium = el.value === 'true';
  }

  createBooking(e: Event) {
    e.preventDefault();
    const user = this.auth.currentUser();
    if (!user || !this.selectedCarId) return;

    const withDriver = (document.getElementById('bookWithDriver') as HTMLSelectElement).value === 'true';
    
    // --- STAGE 1: REAL DATABASE CHECK ---
    this.api.getProfile(user.userId).subscribe(profile => {
      // If choosing self-drive but NO license found in database
      if (!withDriver && (!profile.drivingLicenseNo || profile.drivingLicenseNo === '')) {
         this.showLicenseUpdate = true;
         return; 
      }
      
      // If we reach here, either it is with driver OR they have a license in DB
      this.executeActualBooking(withDriver);
    });
  }

  executeActualBooking(withDriver: boolean) {
    const user = this.auth.currentUser();
    const premiumCheckbox = document.getElementById('bookPremiumDriver') as HTMLInputElement;

    const data = {
      carId: this.selectedCarId,
      withDriver: withDriver,
      premiumDriver: premiumCheckbox ? premiumCheckbox.checked : false,
      startDate: (document.getElementById('bookStartDate') as HTMLInputElement).value,
      endDate: (document.getElementById('bookEndDate') as HTMLInputElement).value,
      customerId: user.userId
    };

    this.api.createBooking(data).subscribe({
      next: (res) => {
        alert('Booking Calculated! Total: Rs.' + res.totalPrice + '. Proceeding to My Bookings.');
        this.router.navigate(['/customer/bookings']);
      },
      error: (err) => {
        const msg = err.error?.error || err.message || 'Error';
        if (msg.includes('License')) {
          this.showLicenseUpdate = true;
        } else if (msg.includes('verified') || msg.includes('profile')) {
          this.showVerification = true;
        } else {
          alert(msg);
        }
      }
    });
  }

  verifyProfile(e: Event) {
    e.preventDefault();
    const user = this.auth.currentUser();
    const data = {
      nic: (document.getElementById('verifyNic') as HTMLInputElement).value,
      address: (document.getElementById('verifyAddress') as HTMLInputElement).value,
      contactNo: (document.getElementById('verifyContact') as HTMLInputElement).value,
      drivingLicenseNo: (document.getElementById('verifyLicense') as HTMLInputElement).value
    };

    this.api.verifyProfile(user.userId, data).subscribe({
      next: () => {
        this.api.confirmVerification(user.userId).subscribe(() => {
          alert('Profile Verified!');
          this.showVerification = false;
          this.showLicenseUpdate = false;
        });
      },
      error: (err) => alert(err.error?.error || 'Verification failed')
    });
  }

  submitLicense(e: Event) {
    e.preventDefault();
    const user = this.auth.currentUser();
    const license = (document.getElementById('onlyLicenseInput') as HTMLInputElement).value;
    const data = { drivingLicenseNo: license };

    this.api.verifyProfile(user.userId, data).subscribe({
      next: () => {
        this.api.confirmVerification(user.userId).subscribe(() => {
          alert('License Updated Successfully!');
          this.showLicenseUpdate = false;
        });
      },
      error: (err) => alert(err.error?.error || 'Failed to update license')
    });
  }
}