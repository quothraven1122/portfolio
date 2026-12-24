import type { NotionBlock, NotionRichText } from "@/types/notion";
import NotionRenderer from "./NotionRenderer";

export default function NotionBlockRenderer({ block }: { block: NotionBlock }) {
  const renderRichText = (richText: NotionRichText[]) => (
    <NotionRenderer richText={richText} />
  );

  const children = block.children?.map((child) => (
    <NotionBlockRenderer key={child.id} block={child} />
  ));

  switch (block.type) {
    case "heading_1":
      return (
        <h1 className="mb-4 mt-8 text-3xl font-bold">
          {renderRichText(block.heading_1!.rich_text)}
        </h1>
      );

    case "heading_2":
      return (
        <h2 className="mb-3 mt-6 text-2xl font-bold">
          {renderRichText(block.heading_2!.rich_text)}
        </h2>
      );

    case "heading_3":
      return (
        <h3 className="mb-2 mt-5 text-xl font-semibold">
          {renderRichText(block.heading_3!.rich_text)}
        </h3>
      );

    case "paragraph":
      return (
        <p className="mb-3 leading-7">
          {renderRichText(block.paragraph!.rich_text)}
        </p>
      );

    case "bulleted_list_item":
      return (
        <ul className="ml-6 list-disc">
          <li>{renderRichText(block.bulleted_list_item!.rich_text)}</li>
          {children}
        </ul>
      );

    case "numbered_list_item":
      return (
        <ol className="ml-6 list-decimal">
          <li>{renderRichText(block.numbered_list_item!.rich_text)}</li>
          {children}
        </ol>
      );

    case "quote":
      return (
        <blockquote className="my-4 border-l-4 border-gray-300 pl-4 text-gray-500">
          {renderRichText(block.quote!.rich_text)}
        </blockquote>
      );

    case "callout":
      return (
        <div className="my-4 rounded-lg bg-gray-100 p-4">
          {renderRichText(block.callout!.rich_text)}
          {children}
        </div>
      );

    case "to_do":
      return (
        <div className="flex gap-2">
          <input type="checkbox" checked={block.to_do!.checked} readOnly />
          <span>{renderRichText(block.to_do!.rich_text)}</span>
        </div>
      );

    case "code":
      return (
        <pre className="my-4 overflow-x-auto rounded-lg bg-gray-100 p-4">
          <code>{renderRichText(block.code!.rich_text)}</code>
        </pre>
      );

    case "divider":
      return <hr className="my-6 border-gray-300" />;

    case "table":
      return (
        <div className="my-5 overflow-x-auto">
          <table className="w-full border-collapse">
            <tbody>
              {block.children?.map((row, rowIndex) => (
                <tr key={row.id}>
                  {row.table_row?.cells.map((cell, cellIndex) => {
                    const isHeader =
                      (block.table!.has_column_header && rowIndex === 0) ||
                      (block.table!.has_row_header && cellIndex === 0);

                    const Cell = isHeader ? "th" : "td";

                    return (
                      <Cell
                        key={cellIndex}
                        className="border border-gray-300 p-3 text-left"
                      >
                        <NotionRenderer richText={cell} />
                      </Cell>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "image": {
      const image = block.image!;
      const imageUrl =
        image.type === "external" ? image.external?.url : image.file?.url;

      return imageUrl ? (
        <figure className="my-5">
          <img src={imageUrl} alt="" className="max-w-full rounded-lg" />
          {image.caption.length > 0 && (
            <figcaption className="mt-2 text-sm text-gray-500">
              <NotionRenderer richText={image.caption} />
            </figcaption>
          )}
        </figure>
      ) : null;
    }

    default:
      return children ? <div>{children}</div> : null;
  }
}
