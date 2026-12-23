"use client";

import {
  About,
  Education,
  Introduction,
  Projects,
  Navigation,
  ScrollToTop,
} from "@/components";
import { useAppearanceObserver } from "@/hooks";

export default function Home() {
  const { targetRef, isAppearing: isScrollToTopAppearing } =
    useAppearanceObserver({
      options: { threshold: 0 },
    });
  return (
    <>
      <Navigation />
      <Introduction observerRef={targetRef} />
      <div className="flex flex-col gap-[100px] pt-[var(--navigation-height)]">
        <About />
        <Education />
        <Projects />
      </div>
      {!isScrollToTopAppearing && <ScrollToTop />}
    </>
  );
}
