import { Channel, DirectMessage, Message, User } from '../types/models';

export interface IChatService {
  getChannels(): Promise<Channel[]>;
  createChannel(name: string, description: string, isPrivate: boolean, userId: string): Promise<Channel>;
  joinChannel(channelId: string, userId: string): Promise<void>;
  leaveChannel(channelId: string, userId: string): Promise<void>;
  getDMs(): Promise<DirectMessage[]>;
  getMessages(conversationId: string, limit?: number, beforeTimestamp?: number): Promise<Message[]>;
  getThreadReplies(parentMessageId: string): Promise<Message[]>;
  sendMessage(message: Omit<Message, 'id' | 'createdAt' | 'status' | 'reactions' | 'threadCount'>): Promise<Message>;
  deleteMessage(conversationId: string, messageId: string): Promise<void>;
  toggleReaction(conversationId: string, messageId: string, emoji: string, userId: string): Promise<void>;
  search(query: string): Promise<{ channels: Channel[]; messages: Message[] }>;
  subscribeToConversation(
    conversationId: string,
    onMessage: (message: Message) => void,
    onTyping?: (userName: string | null) => void,
  ): () => void;
}

const SEED_USERS: User[] = [
  { id: 'user-1', email: 'maya@acme.dev', displayName: 'Maya Lin', title: 'Design Lead', isOnline: true },
  { id: 'user-2', email: 'liam@acme.dev', displayName: 'Liam Chen', title: 'Staff Engineer', isOnline: true },
  { id: 'user-3', email: 'sofia@acme.dev', displayName: 'Sofia Patel', title: 'PM', isOnline: false, lastSeen: Date.now() - 3600_000 },
];

const now = Date.now();
const min = 60_000;
const hour = 3600_000;

class MockChatService implements IChatService {
  private channels: Channel[] = [
    {
      id: 'ch-general',
      name: 'general',
      description: 'Company-wide announcements and team updates.',
      isPrivate: false,
      memberIds: ['user-me', 'user-1', 'user-2', 'user-3'],
      createdBy: 'user-1',
      createdAt: now - 7 * 24 * hour,
      unreadCount: 2,
      lastMessageAt: now - 5 * min,
    },
    {
      id: 'ch-engineering',
      name: 'engineering',
      description: 'Architecture, PR reviews, and release coordination.',
      isPrivate: false,
      memberIds: ['user-me', 'user-2'],
      createdBy: 'user-2',
      createdAt: now - 5 * 24 * hour,
      unreadCount: 0,
      lastMessageAt: now - 2 * hour,
    },
    {
      id: 'ch-design',
      name: 'design',
      description: 'UI critiques, tokens, and Figma handoffs.',
      isPrivate: false,
      memberIds: ['user-1', 'user-3'],
      createdBy: 'user-1',
      createdAt: now - 3 * 24 * hour,
      unreadCount: 1,
      lastMessageAt: now - 4 * hour,
    },
  ];

  private dms: DirectMessage[] = [
    {
      id: 'dm-1',
      participantIds: ['user-me', 'user-1'],
      otherUser: SEED_USERS[0],
      lastMessage: 'Sent over the updated dark mode tokens!',
      lastMessageAt: now - 12 * min,
      unreadCount: 1,
    },
    {
      id: 'dm-2',
      participantIds: ['user-me', 'user-2'],
      otherUser: SEED_USERS[1],
      lastMessage: 'Let me know when the PR is ready for review.',
      lastMessageAt: now - 3 * hour,
      unreadCount: 0,
    },
    {
      id: 'dm-3',
      participantIds: ['user-me', 'user-3'],
      otherUser: SEED_USERS[2],
      lastMessage: 'Syncing on Q4 roadmap tomorrow morning.',
      lastMessageAt: now - 24 * hour,
      unreadCount: 0,
    },
  ];

  private messages: Record<string, Message[]> = {
    'ch-general': [
      {
        id: 'm-1',
        conversationId: 'ch-general',
        conversationType: 'channel',
        senderId: 'user-1',
        senderName: 'Maya Lin',
        text: 'Morning team! New mobile dark theme tokens are live in Figma.',
        createdAt: now - 25 * hour,
        status: 'sent',
        reactions: [{ emoji: '🔥', userIds: ['user-2', 'user-me'] }],
        threadCount: 1,
      },
      {
        id: 'm-2',
        conversationId: 'ch-general',
        conversationType: 'channel',
        senderId: 'user-2',
        senderName: 'Liam Chen',
        text: 'Awesome, pulling those into the Expo app now.',
        createdAt: now - 20 * min,
        status: 'sent',
        reactions: [],
        threadCount: 0,
      },
      {
        id: 'm-3',
        conversationId: 'ch-general',
        conversationType: 'channel',
        senderId: 'user-2',
        senderName: 'Liam Chen',
        text: 'Also added optimistic sending and offline queueing.',
        createdAt: now - 19 * min,
        status: 'sent',
        reactions: [{ emoji: '👍', userIds: ['user-1'] }],
        threadCount: 0,
      },
      {
        id: 'm-4',
        conversationId: 'ch-general',
        conversationType: 'channel',
        senderId: 'user-3',
        senderName: 'Sofia Patel',
        text: 'Looks super clean! Can we test push notifications on iOS & Android today?',
        createdAt: now - 5 * min,
        status: 'sent',
        reactions: [],
        threadCount: 0,
      },
    ],
    'ch-engineering': [
      {
        id: 'm-10',
        conversationId: 'ch-engineering',
        conversationType: 'channel',
        senderId: 'user-2',
        senderName: 'Liam Chen',
        text: 'TypeScript strict mode is enabled across all modules.',
        createdAt: now - 2 * hour,
        status: 'sent',
        reactions: [{ emoji: '🚀', userIds: ['user-me'] }],
        threadCount: 0,
      },
    ],
    'ch-design': [
      {
        id: 'm-15',
        conversationId: 'ch-design',
        conversationType: 'channel',
        senderId: 'user-1',
        senderName: 'Maya Lin',
        text: 'Updated the spacing scale and 12px border radius across all cards.',
        createdAt: now - 4 * hour,
        status: 'sent',
        reactions: [{ emoji: '✨', userIds: ['user-3'] }],
        threadCount: 0,
      },
      {
        id: 'm-16',
        conversationId: 'ch-design',
        conversationType: 'channel',
        senderId: 'user-3',
        senderName: 'Sofia Patel',
        text: 'Looks super crisp on both iOS and Android!',
        createdAt: now - 3.5 * hour,
        status: 'sent',
        reactions: [],
        threadCount: 0,
      },
    ],
    'dm-1': [
      {
        id: 'm-20',
        conversationId: 'dm-1',
        conversationType: 'dm',
        senderId: 'user-1',
        senderName: 'Maya Lin',
        text: 'Sent over the updated dark mode tokens!',
        createdAt: now - 12 * min,
        status: 'sent',
        reactions: [],
        threadCount: 0,
      },
    ],
    'dm-2': [
      {
        id: 'm-21',
        conversationId: 'dm-2',
        conversationType: 'dm',
        senderId: 'user-2',
        senderName: 'Liam Chen',
        text: 'Let me know when the PR is ready for review.',
        createdAt: now - 3 * hour,
        status: 'sent',
        reactions: [],
        threadCount: 0,
      },
    ],
    'dm-3': [
      {
        id: 'm-22',
        conversationId: 'dm-3',
        conversationType: 'dm',
        senderId: 'user-3',
        senderName: 'Sofia Patel',
        text: 'Syncing on Q4 roadmap tomorrow morning.',
        createdAt: now - 24 * hour,
        status: 'sent',
        reactions: [],
        threadCount: 0,
      },
    ],
  };

  private threads: Record<string, Message[]> = {
    'm-1': [
      {
        id: 't-1',
        conversationId: 'ch-general',
        conversationType: 'channel',
        parentId: 'm-1',
        senderId: 'user-2',
        senderName: 'Liam Chen',
        text: 'Love the #6C7CFF indigo accent!',
        createdAt: now - 24 * hour,
        status: 'sent',
        reactions: [],
        threadCount: 0,
      },
    ],
  };

  async getChannels(): Promise<Channel[]> {
    return [...this.channels];
  }

  async createChannel(
    name: string,
    description: string,
    isPrivate: boolean,
    userId: string,
  ): Promise<Channel> {
    const channel: Channel = {
      id: `ch-${Date.now()}`,
      name: name.trim().toLowerCase().replace(/\s+/g, '-'),
      description: description.trim(),
      isPrivate,
      memberIds: [userId],
      createdBy: userId,
      createdAt: Date.now(),
      unreadCount: 0,
    };
    this.channels = [channel, ...this.channels];
    return channel;
  }

  async joinChannel(channelId: string, userId: string): Promise<void> {
    this.channels = this.channels.map((ch) =>
      ch.id === channelId && !ch.memberIds.includes(userId)
        ? { ...ch, memberIds: [...ch.memberIds, userId] }
        : ch,
    );
  }

  async leaveChannel(channelId: string, userId: string): Promise<void> {
    this.channels = this.channels.map((ch) =>
      ch.id === channelId
        ? { ...ch, memberIds: ch.memberIds.filter((id) => id !== userId) }
        : ch,
    );
  }

  async getDMs(): Promise<DirectMessage[]> {
    return [...this.dms];
  }

  async getMessages(
    conversationId: string,
    limit = 30,
    beforeTimestamp?: number,
  ): Promise<Message[]> {
    const list = this.messages[conversationId] ?? [];
    const filtered = beforeTimestamp
      ? list.filter((m) => m.createdAt < beforeTimestamp)
      : list;
    // Return newest-first for inverted FlatList
    return [...filtered].sort((a, b) => b.createdAt - a.createdAt).slice(0, limit);
  }

  async getThreadReplies(parentMessageId: string): Promise<Message[]> {
    return [...(this.threads[parentMessageId] ?? [])].sort(
      (a, b) => a.createdAt - b.createdAt,
    );
  }

  async sendMessage(
    input: Omit<Message, 'id' | 'createdAt' | 'status' | 'reactions' | 'threadCount'>,
  ): Promise<Message> {
    const msg: Message = {
      ...input,
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: Date.now(),
      status: 'sent',
      reactions: [],
      threadCount: 0,
    };

    if (input.parentId) {
      this.threads[input.parentId] = [...(this.threads[input.parentId] ?? []), msg];
      const list = this.messages[input.conversationId] ?? [];
      this.messages[input.conversationId] = list.map((m) =>
        m.id === input.parentId ? { ...m, threadCount: m.threadCount + 1 } : m,
      );
    } else {
      this.messages[input.conversationId] = [
        ...(this.messages[input.conversationId] ?? []),
        msg,
      ];
    }
    return msg;
  }

  async deleteMessage(conversationId: string, messageId: string): Promise<void> {
    this.messages[conversationId] = (this.messages[conversationId] ?? []).filter(
      (m) => m.id !== messageId,
    );
  }

  async toggleReaction(
    conversationId: string,
    messageId: string,
    emoji: string,
    userId: string,
  ): Promise<void> {
    this.messages[conversationId] = (this.messages[conversationId] ?? []).map((m) => {
      if (m.id !== messageId) return m;
      const existing = m.reactions.find((r) => r.emoji === emoji);
      if (!existing) {
        return { ...m, reactions: [...m.reactions, { emoji, userIds: [userId] }] };
      }
      const hasUser = existing.userIds.includes(userId);
      const nextUsers = hasUser
        ? existing.userIds.filter((id) => id !== userId)
        : [...existing.userIds, userId];
      const nextReactions =
        nextUsers.length === 0
          ? m.reactions.filter((r) => r.emoji !== emoji)
          : m.reactions.map((r) => (r.emoji === emoji ? { ...r, userIds: nextUsers } : r));
      return { ...m, reactions: nextReactions };
    });
  }

  async search(query: string): Promise<{ channels: Channel[]; messages: Message[] }> {
    const q = query.trim().toLowerCase();
    if (!q) return { channels: [], messages: [] };
    const channels = this.channels.filter(
      (c) => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q),
    );
    const allMessages = Object.values(this.messages).flat();
    const messages = allMessages.filter(
      (m) => m.text.toLowerCase().includes(q) || m.senderName.toLowerCase().includes(q),
    );
    return { channels, messages };
  }

  subscribeToConversation(
    _conversationId: string,
    _onMessage: (message: Message) => void,
    onTyping?: (userName: string | null) => void,
  ): () => void {
    // Subtle typing indicator simulation for realism
    const timer = setTimeout(() => {
      onTyping?.('Maya Lin');
      setTimeout(() => onTyping?.(null), 2200);
    }, 4500);
    return () => clearTimeout(timer);
  }
}

export const chatService: IChatService = new MockChatService();
