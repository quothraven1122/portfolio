import Image from "next/image";
import { INTRODUCTION } from "@/constants/introduction";

type IntroductionProps = {
  observerRef: React.RefObject<HTMLDivElement | null>;
};

export default function Introduction({ observerRef }: IntroductionProps) {
  return (
    <div
      id="introduction"
      ref={observerRef}
      className="relative h-screen flex flex-col justify-center items-center"
    >
      <div className="w-fit">
        <h1 className="text-[clamp(35px,5vw,60px)] font-extrabold leading-tight text-center md:text-left">
          {INTRODUCTION.title}
        </h1>
        <h2 className="w-full mt-5 text-center md:text-left">
          {INTRODUCTION.subtitle}
        </h2>
      </div>
      <Image
        src="/icons/chevron_down.png"
        width={25}
        height={25}
        alt="chevron icon"
        className="absolute bottom-2 animate-bounce"
      />
    </div>
  );
}
