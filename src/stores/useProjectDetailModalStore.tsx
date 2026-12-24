import { create } from "zustand";

interface ProjectDetailModalState {
  isOpen: boolean;
  notionPageId: string | null;
  openModal: (notionPageId: string) => void;
  closeModal: () => void;
}

const useProjectDetailModal = create<ProjectDetailModalState>((set) => ({
  isOpen: false,
  notionPageId: null,
  openModal: (notionPageId) => set({ isOpen: true, notionPageId }),
  closeModal: () => set({ isOpen: false, notionPageId: null }),
}));

export default useProjectDetailModal;
