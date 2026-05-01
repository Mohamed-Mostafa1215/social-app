import { Component, inject, signal } from '@angular/core';
import { MockDataService } from '../../core/services/mock-data.service';
import { TimeAgoPipe } from '../../shared/pipes/time-ago-pipe';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-messages',
  imports: [CommonModule, NavbarComponent, TimeAgoPipe],
  templateUrl: './messages.component.html',
  styleUrl: './messages.component.css',
})
export class MessagesComponent {
   data = inject(MockDataService);
  selectedChat = signal<any>(null);
}
