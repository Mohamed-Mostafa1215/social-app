import { Injectable } from '@angular/core';
import { User, PostType, Story, Notification, Chat } from '../models/user.interface';

@Injectable({ providedIn: 'root' })
export class MockDataService {
  currentUser: User = {
    id: '1',
    firstName: 'أحمد',
    lastName: 'محمد',
    username: 'ahmed_dev',
    email: 'ahmed@email.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ahmed',
    coverPhoto: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1200',
    bio: 'Full-Stack Developer | Angular Expert | Building amazing web experiences 🚀',
    headline: 'Senior Full-Stack Developer at TechCorp',
    location: 'القاهرة, مصر',
    website: 'ahmeddev.com',
    followers: 2847,
    following: 891,
    posts: 156,
    connections: 543,
    isVerified: true,
    isFollowing: false,
    jobTitle: 'Senior Full-Stack Developer',
    company: 'TechCorp',
    skills: ['Angular', 'TypeScript', 'Node.js', 'Python', 'AWS'],
    joinedDate: '2023-01-15',
  };

  users: User[] = [
    { id: '2', firstName: 'سارة', lastName: 'علي', username: 'sara_design', email: '', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sara', coverPhoto: '', bio: 'UI/UX Designer', headline: 'Lead Designer at DesignHub', location: 'دبي, الإمارات', website: '', followers: 5200, following: 320, posts: 89, connections: 1200, isVerified: true, isFollowing: true, jobTitle: 'Lead Designer', company: 'DesignHub', skills: ['Figma', 'UI/UX', 'Branding'], joinedDate: '2023-03-20' },
    { id: '3', firstName: 'محمد', lastName: 'حسن', username: 'mohammed_code', email: '', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mohammed', coverPhoto: '', bio: 'Backend Developer', headline: 'Backend Engineer at CloudTech', location: 'الرياض, السعودية', website: '', followers: 1890, following: 450, posts: 67, connections: 380, isVerified: false, isFollowing: false, jobTitle: 'Backend Engineer', company: 'CloudTech', skills: ['Python', 'Django', 'PostgreSQL'], joinedDate: '2023-06-10' },
    { id: '4', firstName: 'نور', lastName: 'أحمد', username: 'nour_pm', email: '', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nour', coverPhoto: '', bio: 'Product Manager', headline: 'Senior PM at StartupX', location: 'عمّان, الأردن', website: '', followers: 3400, following: 670, posts: 124, connections: 890, isVerified: true, isFollowing: true, jobTitle: 'Senior PM', company: 'StartupX', skills: ['Agile', 'Scrum', 'Product Strategy'], joinedDate: '2023-02-14' },
    { id: '5', firstName: 'خالد', lastName: 'عمر', username: 'khaled_data', email: '', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=khaled', coverPhoto: '', bio: 'Data Scientist', headline: 'Data Scientist at AI Labs', location: 'القاهرة, مصر', website: '', followers: 4100, following: 290, posts: 201, connections: 670, isVerified: true, isFollowing: false, mutualConnections: 12, jobTitle: 'Data Scientist', company: 'AI Labs', skills: ['Python', 'ML', 'TensorFlow'], joinedDate: '2023-04-05' },
    { id: '6', firstName: 'ليلى', lastName: 'سعيد', username: 'layla_marketing', email: '', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=layla', coverPhoto: '', bio: 'Marketing Director', headline: 'Marketing Director at BrandCo', location: 'بيروت, لبنان', website: '', followers: 6700, following: 540, posts: 312, connections: 2100, isVerified: true, isFollowing: true, jobTitle: 'Marketing Director', company: 'BrandCo', skills: ['Digital Marketing', 'SEO', 'Content'], joinedDate: '2023-01-28' },
  ];

  posts: PostType[] = [
    {
      id: '1', author: this.currentUser, type: 'text',
      content: '🚀 Just shipped a new feature! Built a real-time collaboration tool using Angular, WebSockets, and RxJS. The performance improvements are incredible - 60fps smooth animations and sub-100ms response times.\n\n#Angular #WebDevelopment #TypeScript',
      likes: 234, comments: 45, shares: 67, reposts: 23, isLiked: false, isBookmarked: false, createdAt: '2024-01-15T10:30:00Z',
      tags: ['Angular', 'WebDevelopment', 'TypeScript']
    },
    {
      id: '2', author: this.users[0], type: 'image',
      content: '✨ Excited to share our latest design system - 200+ components built with accessibility in mind. Every pixel has a purpose! 🎨\n\nWhat do you think about this color palette?',
      images: ['https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800', 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800'],
      likes: 567, comments: 89, shares: 123, reposts: 45, isLiked: true, isBookmarked: true, createdAt: '2024-01-15T09:15:00Z',
      tags: ['Design', 'UI', 'DesignSystem']
    },
    {
      id: '3', author: this.users[2], type: 'article',
      content: 'I wrote an in-depth article about scaling microservices architecture.',
      article: { title: 'Scaling Microservices: Lessons from Production', excerpt: 'After running microservices in production for 3 years, here are the 10 most important lessons I learned...', readTime: '8 min read' },
      likes: 892, comments: 156, shares: 234, reposts: 89, isLiked: false, isBookmarked: false, createdAt: '2024-01-14T16:00:00Z'
    },
    {
      id: '4', author: this.users[3], type: 'poll',
      content: 'Quick poll for developers: What\'s your preferred state management solution in Angular? 🤔',
      poll: {
        question: 'Best Angular State Management?',
        options: [
          { text: 'NgRx / Signals', votes: 345, percentage: 42 },
          { text: 'RxJS BehaviorSubjects', votes: 234, percentage: 28 },
          { text: 'Services + DI', votes: 189, percentage: 23 },
          { text: 'Other (comment below)', votes: 56, percentage: 7 }
        ],
        totalVotes: 824
      },
      likes: 445, comments: 78, shares: 34, reposts: 12, isLiked: false, isBookmarked: false, createdAt: '2024-01-14T12:00:00Z'
    },
    {
      id: '5', author: this.users[1], type: 'text',
      content: '🔥 Hot take: The best code is the code you don\'t write.\n\nSpent the day refactoring and removed 2000 lines of code by using Angular\'s new control flow syntax and signals. Less code = fewer bugs = happier developers.\n\nAgree or disagree? 👇',
      likes: 1203, comments: 234, shares: 189, reposts: 67, isLiked: true, isBookmarked: false, createdAt: '2024-01-14T08:30:00Z',
      tags: ['Angular', 'CleanCode', 'Refactoring']
    },
    {
      id: '6', author: this.users[4], type: 'job',
      content: 'We\'re hiring! Join our growing team.',
      job: { title: 'Senior Angular Developer', company: 'BrandCo Digital', location: 'Remote / Beirut', type: 'Full-time' },
      likes: 89, comments: 23, shares: 45, reposts: 34, isLiked: false, isBookmarked: false, createdAt: '2024-01-13T14:00:00Z'
    },
  ];

  stories: Story[] = [
    { id: '1', user: this.currentUser, image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400', viewed: false, createdAt: '2024-01-15T11:00:00Z' },
    { id: '2', user: this.users[0], image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400', viewed: false, createdAt: '2024-01-15T10:00:00Z' },
    { id: '3', user: this.users[1], image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400', viewed: true, createdAt: '2024-01-15T09:00:00Z' },
    { id: '4', user: this.users[2], image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400', viewed: false, createdAt: '2024-01-15T08:00:00Z' },
    { id: '5', user: this.users[3], image: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=400', viewed: true, createdAt: '2024-01-14T22:00:00Z' },
    { id: '6', user: this.users[4], image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=400', viewed: false, createdAt: '2024-01-14T20:00:00Z' },
  ];

  notifications: Notification[] = [
    { id: '1', type: 'like', user: this.users[0], content: 'liked your post about Angular signals', isRead: false, createdAt: '2024-01-15T11:30:00Z' },
    { id: '2', type: 'follow', user: this.users[1], content: 'started following you', isRead: false, createdAt: '2024-01-15T10:45:00Z' },
    { id: '3', type: 'comment', user: this.users[2], content: 'commented: "Great insights on microservices!"', postId: '3', isRead: false, createdAt: '2024-01-15T09:30:00Z' },
    { id: '4', type: 'share', user: this.users[3], content: 'shared your post', postId: '1', isRead: true, createdAt: '2024-01-15T08:00:00Z' },
    { id: '5', type: 'connection', user: this.users[4], content: 'accepted your connection request', isRead: true, createdAt: '2024-01-14T16:00:00Z' },
    { id: '6', type: 'mention', user: this.users[0], content: 'mentioned you in a comment', postId: '2', isRead: true, createdAt: '2024-01-14T14:00:00Z' },
    { id: '7', type: 'job_match', user: this.users[4], content: 'posted a job that matches your skills', isRead: true, createdAt: '2024-01-14T12:00:00Z' },
  ];

  chats: Chat[] = [
    { id: '1', user: this.users[0], lastMessage: { id: '1', senderId: '2', text: 'Hey! Check out the new design system', timestamp: '2024-01-15T11:00:00Z', isRead: false }, unreadCount: 2, isOnline: true },
    { id: '2', user: this.users[2], lastMessage: { id: '2', senderId: '1', text: 'Thanks for the article recommendation!', timestamp: '2024-01-15T09:30:00Z', isRead: true }, unreadCount: 0, isOnline: true },
    { id: '3', user: this.users[3], lastMessage: { id: '3', senderId: '4', text: 'Let\'s schedule a call next week', timestamp: '2024-01-14T18:00:00Z', isRead: true }, unreadCount: 0, isOnline: false },
    { id: '4', user: this.users[1], lastMessage: { id: '4', senderId: '3', text: 'The backend API is ready for testing', timestamp: '2024-01-14T15:00:00Z', isRead: false }, unreadCount: 1, isOnline: false },
  ];

  suggestions: User[] = [
    { ...this.users[0], mutualConnections: 15 },
    { ...this.users[3], mutualConnections: 8 },
    { ...this.users[1], mutualConnections: 23 },
  ];
}