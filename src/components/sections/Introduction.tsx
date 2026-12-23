import Image from "next/image";
import { INTRODUCTION } from "@/constants/introduction";

export default function Introduction() {
  return (
    <div className="relative h-screen flex flex-col justify-center items-center">
      <div className="w-fit">
        <h1 className="text-[clamp(35px,5vw,60px)] font-extrabold leading-tight text-center md:text-left">
          {INTRODUCTION.title}
        </h1>
        <h2 className="w-full mt-5 text-center md:text-left">
          {INTRODUCTION.subtitle}
        </h2>
      </div>
      <Image
        src="/icons/down_chevron.png"
        width={25}
        height={25}
        alt="chevron icon"
        className="absolute bottom-2"
      />
    </div>
  );
}
