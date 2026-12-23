"use client";

import {
  About,
  Education,
  Introduction,
  Projects,
  Navigation,
} from "@/components";

export default function Home() {
  return (
    <>
      <Navigation />
      <Introduction />
      <div className="flex flex-col gap-[100px] pt-[var(--navigation-height)]">
        <About />
        <Education />
        <Projects />
      </div>
    </>
  );
}
