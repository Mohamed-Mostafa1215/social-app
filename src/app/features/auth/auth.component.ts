import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ThemeService } from '../../core/services/theme.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-auth',
  imports: [CommonModule,FormsModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css',
})
export class AuthComponent {
    theme = inject(ThemeService);
  router = inject(Router);
  activeTab = signal<'login' | 'register'>('login');
  email = signal('');
  password = signal('');
  showPassword = signal(false);

  login() {
    this.router.navigate(['/feed']);
  }

  register() {
    this.router.navigate(['/feed']);
  }
}
