import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../../core/services/user.service';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users-list.html',
})
export class UsersListComponent implements OnInit {
  private readonly userService = inject(UserService);

  users: any[] = [];

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (res: any) => {
        // console.log('Users:', res);
        this.users = res;
      },
      error: (err) => {
        console.error('Error:', err);
      },
    });
  }
}