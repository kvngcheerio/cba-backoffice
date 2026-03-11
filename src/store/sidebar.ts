import { create } from 'zustand';

interface SidebarState {
  isCollapsed: boolean;
  openSections: string[];
  toggle: () => void;
  toggleSection: (section: string) => void;
}

export const useSidebarStore = create<SidebarState>((set) => ({
  isCollapsed: false,
  openSections: [],
  toggle: () => set((state) => ({ isCollapsed: !state.isCollapsed })),
  toggleSection: (section) =>
    set((state) => ({
      openSections: state.openSections.includes(section)
        ? state.openSections.filter((s) => s !== section)
        : [...state.openSections, section],
    })),
}));
