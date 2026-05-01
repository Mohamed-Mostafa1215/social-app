import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MockDataService } from '../../core/services/mock-data.service';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { TimeAgoPipe } from '../../shared/pipes/time-ago-pipe';

@Component({
  selector: 'app-notifications',
  imports: [CommonModule, NavbarComponent, TimeAgoPipe],
  templateUrl: './notifications.component.html',
  styleUrl: './notifications.component.css',
})
export class NotificationsComponent {
    data = inject(MockDataService);
  notifications = this.data.notifications;
  activeFilter = signal('الكل');
  filters = ['الكل', 'إعجابات', 'تعليقات', 'متابعات', 'إشعارات العمل'];

  getNotificationIcon(type: string): string {
    const icons: Record<string, string> = {
      like: 'bg-blue-500 text-white',
      comment: 'bg-green-500 text-white',
      follow: 'bg-purple-500 text-white',
      share: 'bg-orange-500 text-white',
      mention: 'bg-pink-500 text-white',
      connection: 'bg-teal-500 text-white',
      job_match: 'bg-indigo-500 text-white',
    };
    return icons[type] || 'bg-gray-500 text-white';
}
}