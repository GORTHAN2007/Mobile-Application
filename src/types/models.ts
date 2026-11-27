export type MessageStatus = 'sending' | 'sent' | 'failed';

export interface User {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  title?: string;
  isOnline: boolean;
  lastSeen?: number;
}

export interface Channel {
  id: string;
  name: string;
  description: string;
  isPrivate: boolean;
  memberIds: string[];
  createdBy: string;
  createdAt: number;
  unreadCount: number;
  lastMessageAt?: number;
}

export interface DirectMessage {
  id: string;
  participantIds: string[];
  otherUser: User;
  lastMessage?: string;
  lastMessageAt?: number;
  unreadCount: number;
}

export interface Reaction {
  emoji: string;
  userIds: string[];
}

export interface Message {
  id: string;
  conversationId: string;
  conversationType: 'channel' | 'dm';
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  text: string;
  imageUrl?: string;
  createdAt: number;
  updatedAt?: number;
  status: MessageStatus;
  reactions: Reaction[];
  threadCount: number;
  parentId?: string;
}

export interface AuthSession {
  user: User;
  token: string;
}
