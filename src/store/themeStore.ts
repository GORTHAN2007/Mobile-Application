import { create } from 'zustand';
import { getCachedJson, setCachedJson } from '../services/storage';

export type ThemeMode = 'dark' | 'light';

interface ThemeState {
  mode: ThemeMode;
  hydrateTheme: () => Promise<void>;
  toggleTheme: () => void;
}

const THEME_KEY = 'teamchat_theme_mode';

export const useThemeStore = create<ThemeState>((set, get) => ({
  mode: 'dark',
  hydrateTheme: async () => {
    const saved = await getCachedJson<ThemeMode>(THEME_KEY);
    if (saved === 'light' || saved === 'dark') {
      set({ mode: saved });
    }
  },
  toggleTheme: () => {
    const next: ThemeMode = get().mode === 'dark' ? 'light' : 'dark';
    set({ mode: next });
    void setCachedJson(THEME_KEY, next);
  },
}));
