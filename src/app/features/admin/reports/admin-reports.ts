import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/api/api.service';

@Component({
  selector: 'app-admin-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-reports.html'
})
export class AdminReportsComponent implements OnInit {
  private api = inject(ApiService);
  reports: any = null;
  ngOnInit() { this.api.getReportSummary().subscribe(res => this.reports = res); }
}