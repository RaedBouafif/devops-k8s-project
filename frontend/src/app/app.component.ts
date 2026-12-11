import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface User {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="max-width:860px;margin:40px auto;padding:24px;background:#fff;border-radius:10px;box-shadow:0 2px 10px rgba(0,0,0,0.08);">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e5e7eb;padding-bottom:16px;margin-bottom:24px;">
        <div>
          <h1 style="margin:0;font-size:22px;">UserHub - User Management Dashboard</h1>
          <p style="margin:4px 0 0;color:#6b7280;font-size:14px;">SESAME DevOps | Raed BOUAFIF &amp; Seif Eddine Kid</p>
        </div>
        <span style="background:#dbeafe;color:#1d4ed8;padding:6px 12px;border-radius:999px;font-size:13px;font-weight:600;">{{ users.length }} user(s)</span>
      </div>

      <table style="width:100%;border-collapse:collapse;margin-bottom:28px;">
        <thead>
          <tr style="background:#f9fafb;text-align:left;border-bottom:2px solid #e5e7eb;">
            <th style="padding:10px;">ID</th>
            <th style="padding:10px;">First Name</th>
            <th style="padding:10px;">Last Name</th>
            <th style="padding:10px;">Email</th>
            <th style="padding:10px;">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let u of users" style="border-bottom:1px solid #e5e7eb;">
            <td style="padding:10px;">#{{ u.id }}</td>
            <td style="padding:10px;">{{ u.firstName }}</td>
            <td style="padding:10px;">{{ u.lastName }}</td>
            <td style="padding:10px;">{{ u.email }}</td>
            <td style="padding:10px;">
              <button (click)="deleteUser(u.id!)" style="background:#ef4444;color:#fff;border:none;padding:6px 12px;border-radius:6px;cursor:pointer;">Delete</button>
            </td>
          </tr>
          <tr *ngIf="users.length === 0">
            <td colspan="5" style="padding:16px;text-align:center;color:#6b7280;">No users yet. Add one below.</td>
          </tr>
        </tbody>
      </table>

      <h2 style="font-size:17px;margin-bottom:12px;">Add a new user</h2>
      <form (ngSubmit)="addUser()" style="display:flex;gap:10px;flex-wrap:wrap;">
        <input [(ngModel)]="newUser.firstName" name="firstName" placeholder="First name" required style="flex:1;min-width:150px;padding:8px 12px;border:1px solid #d1d5db;border-radius:6px;">
        <input [(ngModel)]="newUser.lastName" name="lastName" placeholder="Last name" required style="flex:1;min-width:150px;padding:8px 12px;border:1px solid #d1d5db;border-radius:6px;">
        <input [(ngModel)]="newUser.email" name="email" placeholder="Email" required style="flex:1;min-width:200px;padding:8px 12px;border:1px solid #d1d5db;border-radius:6px;">
        <button type="submit" style="background:#2563eb;color:#fff;border:none;padding:8px 18px;border-radius:6px;cursor:pointer;font-weight:600;">+ Add user</button>
      </form>
      <p *ngIf="error" style="color:#dc2626;margin-top:12px;">{{ error }}</p>
    </div>
  `
})
export class AppComponent implements OnInit {
  private http = inject(HttpClient);
  users: User[] = [];
  newUser: User = { firstName: '', lastName: '', email: '' };
  error = '';

  ngOnInit() { this.loadUsers(); }

  loadUsers() {
    this.http.get<User[]>('/api/users').subscribe({
      next: (data) => { this.users = data; this.error = ''; },
      error: () => { this.error = 'Failed to reach backend API.'; }
    });
  }

  addUser() {
    if (!this.newUser.firstName || !this.newUser.lastName || !this.newUser.email) return;
    this.http.post<User>('/api/users', this.newUser).subscribe({
      next: () => {
        this.newUser = { firstName: '', lastName: '', email: '' };
        this.loadUsers();
      },
      error: () => { this.error = 'Failed to create user.'; }
    });
  }

  deleteUser(id: number) {
    this.http.delete(`/api/users/${id}`).subscribe({
      next: () => this.loadUsers(),
      error: () => { this.error = 'Failed to delete user.'; }
    });
  }
}