export interface User {
  id: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  avatar: string;
  coverPhoto: string;
  bio: string;
  headline: string;
  location: string;
  website: string;
  followers: number;
  following: number;
  posts: number;
  connections: number;
  isVerified: boolean;
  isFollowing: boolean;
  mutualConnections?: number;
  jobTitle?: string;
  company?: string;
  skills?: string[];
  joinedDate: string;
}

export interface PostType {
  id: string;
  author: User;
  content: string;
  type: 'text' | 'image' | 'article' | 'job' | 'poll';
  images?: string[];
  likes: number;
  comments: number;
  shares: number;
  reposts: number;
  isLiked: boolean;
  isBookmarked: boolean;
  createdAt: string;
  poll?: {
    question: string;
    options: { text: string; votes: number; percentage: number }[];
    totalVotes: number;
  };
  article?: {
    title: string;
    excerpt: string;
    readTime: string;
  };
  job?: {
    title: string;
    company: string;
    location: string;
    type: string;
  };
  tags?: string[];
}

export interface Story {
  id: string;
  user: User;
  image: string;
  viewed: boolean;
  createdAt: string;
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'share' | 'mention' | 'connection' | 'job_match';
  user: User;
  content: string;
  postId?: string;
  isRead: boolean;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isRead: boolean;
}

export interface Chat {
  id: string;
  user: User;
  lastMessage: Message;
  unreadCount: number;
  isOnline: boolean;
}