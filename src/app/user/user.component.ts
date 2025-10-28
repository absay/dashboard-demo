import { Component } from '@angular/core';
import { TableDirective } from '@coreui/angular';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [
    CommonModule,
    TableDirective
  ],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})

export class UserComponent {
  constructor(private userService: UserService){}

  userList: User[] = [];
  
  ngOnInit(): void{
    this.userService.getUsers().subscribe((userList) => {
      this.userList = userList.users;
    })
  }
}