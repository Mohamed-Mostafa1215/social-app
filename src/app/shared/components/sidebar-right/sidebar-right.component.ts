import { Component, inject } from '@angular/core';
import { MockDataService } from '../../../core/services/mock-data.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidebar-right',
  imports: [CommonModule, RouterLink],
  templateUrl: './sidebar-right.component.html',
  styleUrl: './sidebar-right.component.css',
})
export class SidebarRightComponent {
    data = inject(MockDataService);

  events = [
    { id: '1', title: 'Angular Meetup Cairo', month: 'يناير', day: '25', time: '7:00 مساءً' },
    { id: '2', title: 'Tech Career Fair', month: 'فبراير', day: '02', time: '10:00 صباحاً' },
    { id: '3', title: 'Web Dev Workshop', month: 'فبراير', day: '15', time: '3:00 مساءً' },
  ];

  toggleFollow(user: any) {
    user.isFollowing = !user.isFollowing;
  }
}
