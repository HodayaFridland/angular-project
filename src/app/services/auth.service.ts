
import { HttpClient } from '@angular/common/http';
import { inject,Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoginResponse, User, UserCreate } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  baseUrl = `https://localhost:7150/api/Auth`;

  http: HttpClient = inject(HttpClient);
  constructor() { }
  
  register(data: UserCreate): Observable<User> {
    return this.http.post<User>(
      `${this.baseUrl}/register`,data);
  }

  login(data: User): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      `${this.baseUrl}/login`,data);
  }
  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }


  getUserRole(): string | null {
    const token = this.getToken();
    if (!token) return null;

    try {
      const payload = token.split('.')[1];
      const decodedPayload = JSON.parse(atob(payload));
      console.log('Decoded Token:', decodedPayload);
      // מחפש שדה role בכל מקום בטוקן
      return decodedPayload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || null;
  } catch (error) {
    console.error('Error decoding token', error);
    return null;
  }
  }

  isAdmin(): boolean {
    return this.getUserRole() === 'Admin';
  }

  logout() {
    localStorage.removeItem('token');
  }
  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}