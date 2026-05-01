import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { MockDataService } from '../../../core/services/mock-data.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-post',
  imports: [CommonModule,FormsModule],
  templateUrl: './create-post.component.html',
  styleUrl: './create-post.component.css',
})
export class CreatePostComponent {
   data = inject(MockDataService);
  isExpanded = signal(false);
  postContent = signal('');
  selectedImages = signal<string[]>([]);

  focusEditor() {
    this.isExpanded.set(true);
  }

  triggerFileUpload() {
    // In a real app, this would trigger file upload
    this.selectedImages.set(['https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800']);
  }

  removeImage() {
    this.selectedImages.set([]);
  }

  onFileSelected(event: Event) {
    // Handle file selection
  }

  createPost() {
    if (this.postContent().trim()) {
      const newPost = {
        id: Date.now().toString(),
        author: this.data.currentUser,
        content: this.postContent(),
        type: 'text' as const,
        images: this.selectedImages(),
        likes: 0, comments: 0, shares: 0, reposts: 0,
        isLiked: false, isBookmarked: false,
        createdAt: new Date().toISOString(),
        tags: []
      };
      this.data.posts.unshift(newPost);
      this.postContent.set('');
      this.selectedImages.set([]);
      this.isExpanded.set(false);
    }
  }
}
