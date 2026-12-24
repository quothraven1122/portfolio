"use client";

import { useEffect, useState } from "react";
import type { NotionBlock } from "@/types/notion";
import NotionBlockRenderer from "./NotionBlockRenderer";

type NotionContentProps = {
  pageId: string;
};
type NotionData = {
  title: string;
  blocks: NotionBlock[];
};

export default function NotionContent({ pageId }: NotionContentProps) {
  const [data, setData] = useState<NotionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNotion = async () => {
      try {
        const res = await fetch(`/api/notion?pageId=${pageId}`);

        if (!res.ok) {
          throw new Error("Notion 데이터를 가져오지 못했습니다.");
        }

        const result: NotionData = await res.json();
        setData(result);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "알 수 없는 오류가 발생했습니다.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchNotion();
  }, [pageId]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!data) return null;

  return (
    <article className="mx-auto min-h-0 w-full flex-1 overflow-y-auto pb-15">
      <h1 className="mb-8 text-4xl font-bold">{data.title}</h1>

      {data.blocks.map((block) => (
        <NotionBlockRenderer key={block.id} block={block} />
      ))}
    </article>
  );
}
