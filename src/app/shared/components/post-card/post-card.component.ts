import { Component, inject, input, signal } from '@angular/core';
import { PostType } from '../../../core/models/user.interface';
import { MockDataService } from '../../../core/services/mock-data.service';
import { FormatNumberPipe } from '../../pipes/format-number-pipe';
import { TimeAgoPipe } from '../../pipes/time-ago-pipe';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-post-card',
  imports: [CommonModule, TimeAgoPipe, FormatNumberPipe,RouterLink],
  templateUrl: './post-card.component.html',
  styleUrl: './post-card.component.css',
})
export class PostCardComponent {
    post = input.required<PostType>();
  data = inject(MockDataService);
  showComments = signal(false);
  hasVoted = signal(false);

  toggleLike() {
    this.post().isLiked = !this.post().isLiked;
    this.post().likes += this.post().isLiked ? 1 : -1;
  }

  toggleBookmark() {
    this.post().isBookmarked = !this.post().isBookmarked;
  }

  votePoll(index: number) {
    this.hasVoted.set(true);
  }
}
