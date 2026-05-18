import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../../../core/api/api.service';
import { FilterDrawerComponent } from '../../../shared/ui/filter-drawer/filter-drawer';

@Component({
  selector: 'app-fleet',
  standalone: true,
  imports: [CommonModule, FilterDrawerComponent],
  templateUrl: './fleet.html'
})
export class FleetComponent implements OnInit {
  private api = inject(ApiService);
  private router = inject(Router);

  cars: any[] = [];
  filteredCars: any[] = [];
  selectedDetail: any = null;

  ngOnInit() {
    this.api.getCarsByStatus('Available').subscribe(data => {
      this.cars = data;
      this.filteredCars = data;
    });
  }

  applyFilters(f: any) {
    this.filteredCars = this.cars.filter(car => {
      if (f.transmission && car.transmission !== f.transmission) return false;
      if (f.fuelType && car.fuelType !== f.fuelType) return false;
      if (car.pricePerDay > f.maxPrice) return false;
      if (f.inStockOnly && car.quantity <= 0) return false;
      return true;
    });
  }

  openDetail(car: any) { this.selectedDetail = car; }

  selectCar(car: any) {
    this.selectedDetail = null;
    this.router.navigate(['/customer/book'], { queryParams: { carId: car.carId, carName: car.brand + ' ' + car.model } });
  }
}