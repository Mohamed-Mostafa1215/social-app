import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MockDataService } from '../../core/services/mock-data.service';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';

@Component({
  selector: 'app-network',
  imports: [CommonModule, RouterLink, NavbarComponent],
  templateUrl: './network.component.html',
  styleUrl: './network.component.css',
})
export class NetworkComponent {
    data = inject(MockDataService);
  activeTab = signal('الاتصالات');
  tabs = ['الاتصالات', 'المتابعون', 'المتابَعون', 'الصفحات'];

  pendingUsers = [
    { ...this.data.users[3], mutualConnections: 5 },
    { ...this.data.users[4], mutualConnections: 12 },
  ];
}
