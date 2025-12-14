export interface Community {
  id: string;
  name: string;
  description: string;
  location: string;
  imageUrl: string;
  members: number;
  category: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'other' | 'system';
  text: string;
  timestamp: Date;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
}

export interface Meeting {
  id: string;
  title: string;
  time: string;
  participants: number;
  status: 'live' | 'scheduled' | 'ended';
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  COMMUNITY_DETAIL = 'COMMUNITY_DETAIL',
}

export enum TabState {
  ANNOUNCEMENTS = 'ANNOUNCEMENTS',
  MEETINGS = 'MEETINGS',
  GROUP_CHAT = 'GROUP_CHAT',
  SINGLE_CHAT = 'SINGLE_CHAT',
  DATA_VAULT = 'DATA_VAULT',
}
