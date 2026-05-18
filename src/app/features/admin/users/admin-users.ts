import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/api/api.service';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-users.html'
})
export class AdminUsersComponent implements OnInit {
  private api = inject(ApiService);
  activeUsers: any[] = [];
  bannedUsers: any[] = [];
  currentRole = 'CUSTOMER';

  ngOnInit() { this.loadUsers('CUSTOMER'); }

  loadUsers(role: string) {
    this.currentRole = role;
    this.api.getUsersByRole(role).subscribe(res => {
      this.activeUsers = res.filter(u => !u.isBanned);
      this.bannedUsers = res.filter(u => u.isBanned);
    });
  }

  banUser(id: string) { this.api.banUser(id).subscribe(() => this.loadUsers(this.currentRole)); }
  unbanUser(id: string) { this.api.unbanUser(id).subscribe(() => this.loadUsers(this.currentRole)); }
}