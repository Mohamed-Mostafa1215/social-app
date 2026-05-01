import { Component, inject } from '@angular/core';
import { MockDataService } from '../../../core/services/mock-data.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormatNumberPipe } from '../../pipes/format-number-pipe';

@Component({
  selector: 'app-sidebar-left',
  imports: [CommonModule, RouterLink, FormatNumberPipe],
  templateUrl: './sidebar-left.component.html',
  styleUrl: './sidebar-left.component.css',
})
export class SidebarLeftComponent {
    data = inject(MockDataService);

  trendingTopics = [
    { tag: '#Angular', posts: '12.5K' },
    { tag: '#WebDev', posts: '8.3K' },
    { tag: '#TypeScript', posts: '6.7K' },
    { tag: '#AI', posts: '45.2K' },
    { tag: '#RemoteWork', posts: '3.1K' },
  ];
}
