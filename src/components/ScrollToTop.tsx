import Image from "next/image";

export default function ScrollToTop() {
  return (
    <div
      onClick={() => {
        window.scrollTo(0, 0);
      }}
      className="fixed bottom-5 right-5 w-fit h-fit p-5 rounded-full flex justify-center items-center cursor-pointer bg-secondary-400 hover:bg-secondary-200 shadow-[0_10px_30px_color-mix(in_srgb,var(--color-secondary-500)_45%,transparent)]"
    >
      <Image src="/icons/arrow_up.svg" width={20} height={20} alt="arrow up" />
    </div>
  );
}
