import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { GiftComponent } from './componetns/gift/gift.component';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { ToolbarModule } from 'primeng/toolbar';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,AvatarModule, ButtonModule, ToolbarModule,RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'angular';
  auth=inject(AuthService);
  logout(){
    this.auth.logout();
    window.location.href = '/login';
  }
  isLoggedIn(): boolean {
    return this.auth.isLoggedIn();
  }
  isAdmin(): boolean {
    return this.auth.isAdmin();
  }
  
}
