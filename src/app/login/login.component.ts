import { Component } from '@angular/core';
import {AuthService } from '../../services/auth.service'
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username = 'emilys';
  password = 'emilyspass';

  constructor(private authService: AuthService) {}

  onLogin() {
    /** 
     * @description Submits the credentials to the auth service.
     * The response is an Observable object, to which it subscribes.
     * When success or error, the data is processed to show the output.
    */
    this.authService.login(this.username, this.password).subscribe({
      next: res => console.log('Login success.', res),
      error: err => console.error('Error when login', err)
    });
  }
}