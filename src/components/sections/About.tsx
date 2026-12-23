import Image from "next/image";
import { Block, TagGroup } from "@/components";
import { PROFILE, TECHSTACK, CERTIFICATIONS } from "../../constants/profile";
import { downloadPdf } from "@/libraries/downloadPdf";

export default function About() {
  return (
    <section
      id="about"
      className="w-fit m-auto px-[25px] pt-[80px] scroll-mt-25 md:w-[1000px]"
    >
      <div className="relative flex flex-col gap-[20px] mb-[5px] sm:flex-row">
        <div className="flex-col mt-25 sm:mt-0">
          <header>PORTFOLIO - 웹 풀스택 개발자</header>
          <h1 className="text-[40px] font-bold">정민주</h1>
          <Image
            src="/images/profile.jpg"
            width={150}
            height={150}
            alt="profile image"
            className="rounded-[20px] border border-primary-300 my-2"
          />
          <div className="text-primary-500 whitespace-nowrap">
            <h2>
              <span className="text-primary-950">사용자</span> 입장에서 문제를
              바라보고,
            </h2>
            <h2>
              더 나은 해결을 위해{" "}
              <span className="text-primary-950">꾸준히</span> 성장합니다.
            </h2>
          </div>
        </div>
        <div className="flex flex-col gap-[10px]">
          {TECHSTACK.map(({ title, text }, i) => (
            <TagGroup key={i} title={title} data={text} />
          ))}
        </div>
      </div>
      <div className="mt-[20px] flex flex-col gap-[10px]">
        <Block title="Profile" data={PROFILE} />
        <Block
          title="Certifications"
          data={CERTIFICATIONS}
          variant="parentheses"
        />
      </div>
    </section>
  );
}
