import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppSettings } from '../types';

interface SettingsStore {
  settings: AppSettings;
  updateSettings: (patch: Partial<AppSettings>) => void;
}

const DEFAULTS: AppSettings = {
  theme: 'light',
  proteinGoal: 120,
  housemateName: 'Me',
  weekStartsMonday: true,
};

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      settings: DEFAULTS,
      updateSettings: (patch) =>
        set((s) => {
          const next = { ...s.settings, ...patch };
          if (patch.theme) {
            document.documentElement.classList.toggle('dark', patch.theme === 'dark');
          }
          return { settings: next };
        }),
    }),
    { name: 'fp.settings' },
  ),
);
