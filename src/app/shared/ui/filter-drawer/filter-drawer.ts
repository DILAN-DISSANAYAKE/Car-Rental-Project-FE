import { Component, signal, output, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/api/api.service';

@Component({
  selector: 'app-filter-drawer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './filter-drawer.html'
})
export class FilterDrawerComponent implements OnInit {
  private api = inject(ApiService);
  
  visible = signal(false);
  filterChanged = output<any>();
  
  fuelTypes: string[] = [];
  filters: any = { transmission: '', fuelType: '', maxPrice: 30000, inStockOnly: false };

  ngOnInit() {
    this.api.getFuelTypes().subscribe(res => this.fuelTypes = res);
  }

  open() { this.visible.set(true); }
  close() { this.visible.set(false); }
  
  toggle(key: string, val: string) {
    this.filters[key] = this.filters[key] === val ? '' : val;
    this.filterChanged.emit(this.filters);
  }
  
  set(key: string, e: any) {
    this.filters[key] = e.target.value;
    this.filterChanged.emit(this.filters);
  }
  
  toggleStock() {
    this.filters.inStockOnly = !this.filters.inStockOnly;
    this.filterChanged.emit(this.filters);
  }

  reset() {
    this.filters = { transmission: '', fuelType: '', maxPrice: 30000, inStockOnly: false };
    this.filterChanged.emit(this.filters);
  }
}