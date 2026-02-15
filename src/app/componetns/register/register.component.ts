
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { UserCreate } from '../../models/user';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { CommonModule } from '@angular/common';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { Component, inject, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms'; // הוספת אלו
import { Router } from '@angular/router';

// ... שאר האימפורטים של PrimeNG

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, // החלפת FormsModule ב-ReactiveFormsModule
    ButtonModule, 
    InputTextModule, 
    PasswordModule, 
    CardModule
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent implements OnInit {
registerForm!: FormGroup; 
router = inject(Router);
authService = inject(AuthService);
fb=inject(FormBuilder); 
  constructor() {}

  ngOnInit() {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      phone: ['', [Validators.pattern('^[0-9]*$')]] 
    });
  }

  register() {
    if (this.registerForm.valid) {
      this.authService.register(this.registerForm.value).subscribe({
        next: res => {
          console.log('Success', res);
           this.router.navigate(['/login']);  
        },
        error: err => console.error('Error', err)
      });
    }
  }
}
// @Component({
//   selector: 'app-register',
//   imports: [CommonModule, FormsModule, ButtonModule, IconFieldModule, InputIconModule, InputTextModule, PasswordModule,CardModule
// ]
// ,
//   templateUrl: './register.component.html',
//   styleUrl: './register.component.scss'
// })
// export class RegisterComponent {
// user:UserCreate={
//   name:'',
//   email:'',
//   password:'',
//   phone:''
// }
// constructor(private authService: AuthService) {}
// register() {
//     this.authService.register(this.user)
//     .subscribe({
//       next: res => {
//         console.log('Registration successful', res);
//         window.location.href = '/login';
//       },
//       error: err => {
//         console.error('Registration failed', err);
//       }
//     });
//   }


// }
