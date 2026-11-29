import { create } from 'zustand';
import { Channel, DirectMessage, Message } from '../types/models';
import { chatService } from '../services/chatService';
import { getCachedJson, setCachedJson } from '../services/storage';

interface QueuedMessage {
  tempId: string;
  conversationId: string;
  conversationType: 'channel' | 'dm';
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  text: string;
  imageUrl?: string;
  parentId?: string;
}

interface ChatState {
  channels: Channel[];
  dms: DirectMessage[];
  messagesByConversation: Record<string, Message[]>;
  threadsByParent: Record<string, Message[]>;
  typingByConversation: Record<string, string | null>;
  activeConversationId: string | null;
  offlineQueue: QueuedMessage[];
  isLoadingChannels: boolean;
  isLoadingMessages: boolean;
  error: string | null;

  fetchChannels: () => Promise<void>;
  fetchDMs: () => Promise<void>;
  fetchMessages: (conversationId: string) => Promise<void>;
  loadMoreMessages: (conversationId: string) => Promise<boolean>;
  fetchThread: (parentMessageId: string) => Promise<void>;
  sendMessage: (
    params: Omit<QueuedMessage, 'tempId'>,
    isOnline: boolean,
  ) => Promise<void>;
  flushOfflineQueue: () => Promise<void>;
  deleteMessage: (conversationId: string, messageId: string) => Promise<void>;
  toggleReaction: (
    conversationId: string,
    messageId: string,
    emoji: string,
    userId: string,
  ) => Promise<void>;
  createChannel: (
    name: string,
    description: string,
    isPrivate: boolean,
    userId: string,
  ) => Promise<Channel>;
  joinChannel: (channelId: string, userId: string) => Promise<void>;
  leaveChannel: (channelId: string, userId: string) => Promise<void>;
  setTyping: (conversationId: string, userName: string | null) => void;
  setActiveConversationId: (conversationId: string | null) => void;
  markConversationRead: (conversationId: string) => void;
  retryMessage: (conversationId: string, messageId: string) => Promise<void>;
}

export const useChatStore = create<ChatState>((set, get) => ({
  channels: [],
  dms: [],
  messagesByConversation: {},
  threadsByParent: {},
  typingByConversation: {},
  activeConversationId: null,
  offlineQueue: [],
  isLoadingChannels: false,
  isLoadingMessages: false,
  error: null,

  fetchChannels: async () => {
    set({ isLoadingChannels: true, error: null });
    try {
      const channels = await chatService.getChannels();
      set({ channels, isLoadingChannels: false });
    } catch (err) {
      set({
        isLoadingChannels: false,
        error: err instanceof Error ? err.message : 'Failed to load channels',
      });
    }
  },

  fetchDMs: async () => {
    try {
      const dms = await chatService.getDMs();
      set({ dms });
    } catch {
      // handled gracefully
    }
  },

  fetchMessages: async (conversationId) => {
    set({ isLoadingMessages: true });
    try {
      const cached = await getCachedJson<Message[]>(`msgs_${conversationId}`);
      if (cached && !get().messagesByConversation[conversationId]) {
        set((s) => ({
          messagesByConversation: { ...s.messagesByConversation, [conversationId]: cached },
        }));
      }
      const messages = await chatService.getMessages(conversationId, 30);
      await setCachedJson(`msgs_${conversationId}`, messages);
      set((s) => ({
        messagesByConversation: { ...s.messagesByConversation, [conversationId]: messages },
        isLoadingMessages: false,
      }));
    } catch {
      set({ isLoadingMessages: false });
    }
  },

  loadMoreMessages: async (conversationId) => {
    const current = get().messagesByConversation[conversationId] ?? [];
    if (current.length === 0) return false;
    const oldest = current[current.length - 1].createdAt;
    const older = await chatService.getMessages(conversationId, 30, oldest);
    if (older.length === 0) return false;
    set((s) => ({
      messagesByConversation: {
        ...s.messagesByConversation,
        [conversationId]: [...current, ...older],
      },
    }));
    return true;
  },

  fetchThread: async (parentMessageId) => {
    const replies = await chatService.getThreadReplies(parentMessageId);
    set((s) => ({
      threadsByParent: { ...s.threadsByParent, [parentMessageId]: replies },
    }));
  },

  sendMessage: async (params, isOnline) => {
    const tempId = `temp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const optimistic: Message = {
      id: tempId,
      conversationId: params.conversationId,
      conversationType: params.conversationType,
      senderId: params.senderId,
      senderName: params.senderName,
      senderAvatar: params.senderAvatar,
      text: params.text,
      imageUrl: params.imageUrl,
      parentId: params.parentId,
      createdAt: Date.now(),
      status: isOnline ? 'sending' : 'failed',
      reactions: [],
      threadCount: 0,
    };

    if (params.parentId) {
      const pid = params.parentId;
      set((s) => ({
        threadsByParent: {
          ...s.threadsByParent,
          [pid]: [...(s.threadsByParent[pid] ?? []), optimistic],
        },
      }));
    } else {
      set((s) => ({
        messagesByConversation: {
          ...s.messagesByConversation,
          [params.conversationId]: [
            optimistic,
            ...(s.messagesByConversation[params.conversationId] ?? []),
          ],
        },
      }));
    }

    if (!isOnline) {
      set((s) => ({
        offlineQueue: [...s.offlineQueue, { ...params, tempId }],
      }));
      return;
    }

    try {
      const saved = await chatService.sendMessage(params);
      if (params.parentId) {
        const pid = params.parentId;
        set((s) => ({
          threadsByParent: {
            ...s.threadsByParent,
            [pid]: (s.threadsByParent[pid] ?? []).map((m) =>
              m.id === tempId ? saved : m,
            ),
          },
          messagesByConversation: {
            ...s.messagesByConversation,
            [params.conversationId]: (
              s.messagesByConversation[params.conversationId] ?? []
            ).map((m) =>
              m.id === pid ? { ...m, threadCount: m.threadCount + 1 } : m,
            ),
          },
        }));
      } else {
        set((s) => ({
          messagesByConversation: {
            ...s.messagesByConversation,
            [params.conversationId]: (
              s.messagesByConversation[params.conversationId] ?? []
            ).map((m) => (m.id === tempId ? saved : m)),
          },
        }));
      }
    } catch {
      set((s) => ({
        messagesByConversation: {
          ...s.messagesByConversation,
          [params.conversationId]: (
            s.messagesByConversation[params.conversationId] ?? []
          ).map((m) => (m.id === tempId ? { ...m, status: 'failed' } : m)),
        },
      }));
    }
  },

  flushOfflineQueue: async () => {
    const queue = [...get().offlineQueue];
    if (queue.length === 0) return;
    set({ offlineQueue: [] });
    for (const item of queue) {
      try {
        const saved = await chatService.sendMessage(item);
        set((s) => ({
          messagesByConversation: {
            ...s.messagesByConversation,
            [item.conversationId]: (
              s.messagesByConversation[item.conversationId] ?? []
            ).map((m) => (m.id === item.tempId ? saved : m)),
          },
        }));
      } catch {
        // re-queue if still failing
        set((s) => ({ offlineQueue: [...s.offlineQueue, item] }));
      }
    }
  },

  deleteMessage: async (conversationId, messageId) => {
    await chatService.deleteMessage(conversationId, messageId);
    set((s) => ({
      messagesByConversation: {
        ...s.messagesByConversation,
        [conversationId]: (s.messagesByConversation[conversationId] ?? []).filter(
          (m) => m.id !== messageId,
        ),
      },
    }));
  },

  toggleReaction: async (conversationId, messageId, emoji, userId) => {
    await chatService.toggleReaction(conversationId, messageId, emoji, userId);
    const updated = await chatService.getMessages(conversationId, 30);
    set((s) => ({
      messagesByConversation: {
        ...s.messagesByConversation,
        [conversationId]: updated,
      },
    }));
  },

  createChannel: async (name, description, isPrivate, userId) => {
    const channel = await chatService.createChannel(name, description, isPrivate, userId);
    set((s) => ({ channels: [channel, ...s.channels] }));
    return channel;
  },

  joinChannel: async (channelId, userId) => {
    await chatService.joinChannel(channelId, userId);
    await get().fetchChannels();
  },

  leaveChannel: async (channelId, userId) => {
    await chatService.leaveChannel(channelId, userId);
    await get().fetchChannels();
  },

  setTyping: (conversationId, userName) => {
    set((s) => ({
      typingByConversation: { ...s.typingByConversation, [conversationId]: userName },
    }));
  },

  setActiveConversationId: (conversationId) => {
    set({ activeConversationId: conversationId });
  },

  markConversationRead: (conversationId) => {
    set((s) => ({
      channels: s.channels.map((ch) =>
        ch.id === conversationId ? { ...ch, unreadCount: 0 } : ch,
      ),
      dms: s.dms.map((dm) =>
        dm.id === conversationId ? { ...dm, unreadCount: 0 } : dm,
      ),
    }));
  },

  retryMessage: async (conversationId, messageId) => {
    const list = get().messagesByConversation[conversationId] ?? [];
    const target = list.find((m) => m.id === messageId);
    if (!target) return;

    set((s) => ({
      messagesByConversation: {
        ...s.messagesByConversation,
        [conversationId]: (s.messagesByConversation[conversationId] ?? []).map((m) =>
          m.id === messageId ? { ...m, status: 'sending' } : m,
        ),
      },
    }));

    try {
      const saved = await chatService.sendMessage({
        conversationId: target.conversationId,
        conversationType: target.conversationType,
        senderId: target.senderId,
        senderName: target.senderName,
        senderAvatar: target.senderAvatar,
        text: target.text,
        imageUrl: target.imageUrl,
        parentId: target.parentId,
      });
      set((s) => ({
        messagesByConversation: {
          ...s.messagesByConversation,
          [conversationId]: (s.messagesByConversation[conversationId] ?? []).map((m) =>
            m.id === messageId ? saved : m,
          ),
        },
      }));
    } catch {
      set((s) => ({
        messagesByConversation: {
          ...s.messagesByConversation,
          [conversationId]: (s.messagesByConversation[conversationId] ?? []).map((m) =>
            m.id === messageId ? { ...m, status: 'failed' } : m,
          ),
        },
      }));
    }
  },
}));
