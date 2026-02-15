import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-login',
  imports: [ FormsModule,
    InputTextModule,
    PasswordModule,
    ButtonModule,
    CardModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  email = '';
  password = '';

  constructor() {}
authService=inject(AuthService);
  login() {
    this.authService.login({
      email: this.email,
      password: this.password
    }).subscribe({
      next: res => {
        this.authService.saveToken(res.token);
        console.log('Token saved');
        window.location.href = '/home';
      },
      error: err => {
        console.error('Login failed', err);
      }
    });
  }
}
