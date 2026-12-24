import { NextResponse } from "next/server";
import { notion } from "@/libraries/notion";
import type { NotionBlock } from "@/types/notion";

async function getBlocks(blockId: string): Promise<NotionBlock[]> {
  const results: NotionBlock[] = [];
  let cursor: string | undefined;

  do {
    const response = await notion.blocks.children.list({
      block_id: blockId,
      page_size: 100,
      ...(cursor ? { start_cursor: cursor } : {}),
    });

    const blocks = response.results as unknown as NotionBlock[];

    const nestedBlocks = await Promise.all(
      blocks.map(async (block) => {
        if (!block.has_children) return block;

        return {
          ...block,
          children: await getBlocks(block.id),
        };
      }),
    );

    results.push(...nestedBlocks);

    cursor = response.has_more
      ? (response.next_cursor ?? undefined)
      : undefined;
  } while (cursor);

  return results;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const pageId = searchParams.get("pageId");

    if (!pageId) {
      throw new Error("NOTION PAGE ID가 설정되지 않았습니다.");
    }

    const page = await notion.pages.retrieve({
      page_id: pageId,
    });

    const properties = "properties" in page ? page.properties : {};

    const titleProperty = Object.values(properties).find(
      (property) => property.type === "title",
    );

    const title =
      titleProperty?.type === "title"
        ? titleProperty.title.map((item) => item.plain_text).join("")
        : "";

    const blocks = await getBlocks(pageId);

    return NextResponse.json({
      title,
      blocks,
    });
  } catch (error) {
    console.error("Notion API Error:", error);

    return NextResponse.json(
      { message: "Notion 페이지를 가져오지 못했습니다." },
      { status: 500 },
    );
  }
}
