"use client";

import { useEffect } from "react";
import { useModal } from "@/stores";
import { XIcon } from "@/components";

export default function ProjectDetailModal() {
  const isOpen = useModal((state) => state.isOpen);
  const closeModal = useModal((state) => state.closeModal);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="w-screen h-screen fixed z-[100] bg-primary-600/50">
      <XIcon
        size={25}
        onClick={closeModal}
        className="absolute top-10 right-12"
      />
      <div></div>
    </div>
  );
}
