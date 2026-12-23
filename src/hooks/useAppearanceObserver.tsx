import { useState, useEffect, useRef } from "react";

//root는 무조건 null이야 viewport 기준으로 intersect 계산
//그래서 options에 root를 받지 않음
type useIntersectionObserverProps = {
  options?: Omit<IntersectionObserverInit, "root">;
};

//viewport에 나타나고 있는지 하나만 관찰하는 함수
export default function useAppearanceObserver({
  options = {},
}: useIntersectionObserverProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const [isAppearing, setIsAppearing] = useState(false);

  useEffect(() => {
    if (!targetRef.current) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsAppearing(entry.isIntersecting);
    }, options);

    observer.observe(targetRef.current);

    return () => observer.disconnect();
  }, [options]);
  return { targetRef, isAppearing };
}
