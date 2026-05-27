import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ShoppingStore {
  bought: Record<string, boolean>;
  customItems: string[];
  toggleBought: (key: string) => void;
  addCustomItem: (name: string) => void;
  removeCustomItem: (name: string) => void;
  clearBought: () => void;
  setAll: (bought: Record<string, boolean>, customItems: string[]) => void;
}

export const useShoppingStore = create<ShoppingStore>()(
  persist(
    (set) => ({
      bought: {},
      customItems: [],
      toggleBought: (key) =>
        set((s) => {
          const next = { ...s.bought };
          if (next[key]) delete next[key]; else next[key] = true;
          return { bought: next };
        }),
      addCustomItem: (name) =>
        set((s) => ({ customItems: [...s.customItems.filter((x) => x !== name), name] })),
      removeCustomItem: (name) =>
        set((s) => ({ customItems: s.customItems.filter((x) => x !== name) })),
      clearBought: () => set({ bought: {} }),
      setAll: (bought, customItems) => set({ bought, customItems }),
    }),
    { name: 'fp.bought' },
  ),
);
