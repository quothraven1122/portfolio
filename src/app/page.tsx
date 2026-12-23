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
      <div className="flex flex-col gap-[100px]">
        <Introduction />
        <div>
          <About />
          <Education />
          <Projects />
        </div>
      </div>
    </>
  );
}
