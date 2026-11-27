import { create } from 'zustand';
import { User } from '../types/models';
import { clearSession, loadSession, saveSession } from '../services/storage';

interface AuthState {
  user: User | null;
  token: string | null;
  isHydrated: boolean;
  isLoading: boolean;
  error: string | null;
  hydrate: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (displayName: string, email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<Pick<User, 'displayName' | 'avatarUrl' | 'title'>>) => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isHydrated: false,
  isLoading: false,
  error: null,

  hydrate: async () => {
    try {
      const session = await loadSession();
      if (session) {
        set({ user: session.user, token: session.token, isHydrated: true });
      } else {
        set({ isHydrated: true });
      }
    } catch {
      set({ isHydrated: true });
    }
  },

  signIn: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const trimmedEmail = email.trim().toLowerCase();
      if (!trimmedEmail.includes('@') || password.length < 6) {
        throw new Error('Enter a valid email and a password of at least 6 characters.');
      }
      const user: User = {
        id: 'user-me',
        email: trimmedEmail,
        displayName: trimmedEmail.split('@')[0] || 'Alex Rivera',
        title: 'Product Engineer',
        isOnline: true,
      };
      const token = `tok_${Date.now()}`;
      await saveSession({ user, token });
      set({ user, token, isLoading: false });
    } catch (err) {
      set({
        isLoading: false,
        error: err instanceof Error ? err.message : 'Unable to sign in.',
      });
    }
  },

  signUp: async (displayName, email, password) => {
    set({ isLoading: true, error: null });
    try {
      const trimmedName = displayName.trim();
      const trimmedEmail = email.trim().toLowerCase();
      if (trimmedName.length < 2) {
        throw new Error('Display name must be at least 2 characters.');
      }
      if (!trimmedEmail.includes('@') || password.length < 6) {
        throw new Error('Enter a valid email and a password of at least 6 characters.');
      }
      const user: User = {
        id: 'user-me',
        email: trimmedEmail,
        displayName: trimmedName,
        title: 'Member',
        isOnline: true,
      };
      const token = `tok_${Date.now()}`;
      await saveSession({ user, token });
      set({ user, token, isLoading: false });
    } catch (err) {
      set({
        isLoading: false,
        error: err instanceof Error ? err.message : 'Unable to create account.',
      });
    }
  },

  signOut: async () => {
    await clearSession();
    set({ user: null, token: null, error: null });
  },

  updateProfile: async (updates) => {
    const { user, token } = get();
    if (!user || !token) return;
    const updatedUser: User = { ...user, ...updates };
    await saveSession({ user: updatedUser, token });
    set({ user: updatedUser });
  },

  clearError: () => set({ error: null }),
}));
