import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { MockDataService } from '../../core/services/mock-data.service';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { PostCardComponent } from '../../shared/components/post-card/post-card.component';

@Component({
  selector: 'app-profile',
  imports: [CommonModule , NavbarComponent, PostCardComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent {
    data = inject(MockDataService);
  user = this.data.currentUser;
  activeTab = signal('المنشورات');
  tabs = ['المنشورات', 'نبذة', 'الوسائط', 'الإعجابات'];

  stats = [
    { label: 'متابع', value: this.user.followers },
    { label: 'متابَع', value: this.user.following },
    { label: 'منشور', value: this.user.posts },
    { label: 'اتصال', value: this.user.connections },
  ];

  get userPosts() {
    return this.data.posts.filter(p => p.author.id === this.user.id);
  }
}
