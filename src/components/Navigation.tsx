import Image from "next/image";
import { downloadPdf } from "@/libraries/downloadPdf";
import { ScrollProgressBar } from "@/components";
import { useLanguage } from "@/stores";

export default function Navigation() {
  const { switchLanguage } = useLanguage();
  return (
    <nav className="fixed inset-x-0 top-0 z-50 ">
      <ScrollProgressBar />
      <div className="h-[var(--navigation-height)] flex items-center justify-between px-8 md:px-15 bg-white border-b border-neutral-200/70 shadow-sm">
        <div className="w-44 items-center gap-2 flex">
          Available for work
          <div className="animate-ripple h-2 w-2 rounded-full bg-green-500"></div>
        </div>
        <div className="hidden text-[12px] text-primary-400 cursor-pointer md:flex md:gap-8">
          <a href="#introduction">Introduction</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
        </div>
        <div
          onClick={() => {
            switchLanguage();
          }}
          className="h-full flex gap-2 items-center"
        >
          <div className="w-fit h-fit p-2 rounded-md border border-primary-200 hover:bg-primary-200 cursor-pointer transition-colors">
            <Image
              width={18}
              height={18}
              src="/icons/language.png"
              alt="pdf 아이콘"
            />
          </div>
          <div
            onClick={downloadPdf}
            className="w-fit h-fit p-2 rounded-md border border-primary-200 hover:bg-primary-200 cursor-pointer transition-colors"
          >
            <Image
              width={18}
              height={18}
              src="/icons/pdf.svg"
              alt="pdf 아이콘"
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
