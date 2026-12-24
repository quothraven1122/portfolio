"use client";

import { useEffect } from "react";
import { useProjectDetailModal } from "@/stores";
import { XIcon, NotionContent } from "@/components";
import { cn } from "@/libraries/cn";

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
    <div className="fixed inset-0 w-screen h-screen z-[100] bg-primary-600/50">
      <div className="h-full relative mx-auto flex flex-col overflow-hidden bg-white px-15 py-15 lg:w-[80%] lg:rounded-t-[20px] lg:mt-5 animate-slide-up">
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
