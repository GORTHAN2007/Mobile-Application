import { create } from 'zustand';
import { getCachedJson, setCachedJson } from '../services/storage';
const THEME_KEY = 'teamchat_theme_mode';
export const useThemeStore = create((set, get) => ({
    mode: 'dark',
    hydrateTheme: async () => {
        const saved = await getCachedJson(THEME_KEY);
        if (saved === 'light' || saved === 'dark') {
            set({ mode: saved });
        }
    },
    toggleTheme: () => {
        const next = get().mode === 'dark' ? 'light' : 'dark';
        set({ mode: next });
        void setCachedJson(THEME_KEY, next);
    },
}));
