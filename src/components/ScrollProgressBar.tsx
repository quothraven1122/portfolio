import { useScrollProgress } from "@/hooks";

export default function ScrollProgressBar() {
  const { scrollProgress } = useScrollProgress();

  return (
    <div className="h-[1px] bg-primary-300">
      <div
        style={{ width: `${scrollProgress}%` }}
        className={`h-full bg-secondary-400`}
      ></div>
    </div>
  );
}
