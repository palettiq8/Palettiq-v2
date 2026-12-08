import { create } from "zustand";

interface FiltersDrawerState {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  openFiltersDrawer: () => void;
}

export const useFiltersDrawerStore = create<FiltersDrawerState>((set) => ({
  isOpen: false,
  setIsOpen: (isOpen) => set({ isOpen }),
  openFiltersDrawer: () => set({ isOpen: true }),
}));
