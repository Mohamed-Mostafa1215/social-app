// app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'feed', pathMatch: 'full' },

  {
    path: 'auth',
    loadComponent: () => import('./features/auth/auth.component').then(c => c.AuthComponent),
  },
  {
    path: 'feed',
    loadComponent: () => import('./features/feed/feed.component').then(c => c.FeedComponent),
  },
  {
    path: 'profile/:id',
    loadComponent: () => import('./features/profile/profile.component').then(c => c.ProfileComponent),
  },
  {
    path: 'notifications',
    loadComponent: () => import('./features/notifications/notifications.component').then(c => c.NotificationsComponent),
  },
  {
    path: 'network',
    loadComponent: () => import('./features/network/network.component').then(c => c.NetworkComponent),
  },
  {
    path: 'jobs',
    loadComponent: () => import('./features/jobs/jobs.component').then(c => c.JobsComponent),
  },
  {
    path: 'messages',
    loadComponent: () => import('./features/messages/messages.component').then(c => c.MessagesComponent),
  },

  { path: '**', redirectTo: 'auth' },
];