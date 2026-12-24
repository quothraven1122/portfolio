import { create } from "zustand";

interface ModalState {
  isOpen: boolean;
  notionPageId: string | null;
  openModal: (notionPageId: string) => void;
  closeModal: () => void;
}

const useModal = create<ModalState>((set) => ({
  isOpen: false,
  notionPageId: null,
  openModal: (notionPageId) => set({ isOpen: true, notionPageId }),
  closeModal: () => set({ isOpen: false, notionPageId: null }),
}));

export default useModal;
