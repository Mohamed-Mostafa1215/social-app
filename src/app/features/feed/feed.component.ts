import { Component, inject, signal } from '@angular/core';
import { MockDataService } from '../../core/services/mock-data.service';
import { CommonModule } from '@angular/common';
import { CreatePostComponent } from '../../shared/components/create-post/create-post.component';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { PostCardComponent } from '../../shared/components/post-card/post-card.component';
import { SidebarLeftComponent } from '../../shared/components/sidebar-left/sidebar-left.component';
import { SidebarRightComponent } from '../../shared/components/sidebar-right/sidebar-right.component';
import { StoriesComponent } from '../../shared/components/stories/stories.component';

@Component({
  selector: 'app-feed',
  imports: [
    CommonModule,
    NavbarComponent,
    CreatePostComponent,
    PostCardComponent,
    StoriesComponent,
    SidebarLeftComponent,
    SidebarRightComponent,
  ],
  templateUrl: './feed.component.html',
  styleUrl: './feed.component.css',
})
export class FeedComponent {
    data = inject(MockDataService);
  activeFilter = signal('الكل');
  feedFilters = ['الكل', 'متابعون', 'شائع', 'وظائف'];
}
