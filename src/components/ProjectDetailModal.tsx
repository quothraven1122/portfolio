"use client";

import { useEffect } from "react";
import { useProjectDetailModal } from "@/stores";
import { XIcon, NotionContent } from "@/components";

export default function ProjectDetailModal() {
  const isOpen = useProjectDetailModal((state) => state.isOpen);
  const closeModal = useProjectDetailModal((state) => state.closeModal);
  const notionPageId = useProjectDetailModal((state) => state.notionPageId);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen || !notionPageId) return null;

  return (
    <div className="w-screen h-screen fixed z-[100] bg-primary-600/50">
      <div className="relative mx-auto min-h-screen bg-white px-15 py-15 lg:rounded-[20px] lg:mt-5 lg:w-[80%] animate-slide-up">
        <XIcon
          size={25}
          onClick={closeModal}
          className="absolute top-5 right-5"
        />
        <NotionContent pageId={notionPageId} />
      </div>
    </div>
  );
}
