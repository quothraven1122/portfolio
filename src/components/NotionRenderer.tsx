import type { CSSProperties } from "react";
import type { NotionRichText } from "@/types/notion";

const colors: Record<string, string> = {
  gray: "#9B9A97",
  brown: "#64473A",
  orange: "#D9730D",
  yellow: "#DFAB01",
  green: "#448361",
  blue: "#337EA9",
  purple: "#9065B0",
  pink: "#C14C8A",
  red: "#D44C47",
};

function getColorStyle(color: string): CSSProperties {
  if (color.endsWith("_background")) {
    const baseColor = color.replace("_background", "");
    const backgrounds: Record<string, string> = {
      gray: "#EBECED",
      brown: "#E9E5E3",
      orange: "#FAEBDD",
      yellow: "#FBF3DB",
      green: "#DDECE2",
      blue: "#DDEBF1",
      purple: "#EAE4F2",
      pink: "#F4DFEB",
      red: "#FBE4E4",
    };

    return {
      backgroundColor: backgrounds[baseColor] ?? "transparent",
    };
  }

  return {
    color: colors[color] ?? "inherit",
  };
}

export default function NotionRenderer({
  richText,
}: {
  richText: NotionRichText[];
}) {
  return (
    <>
      {richText.map((text, index) => {
        const { annotations } = text;

        const style: CSSProperties = {
          ...getColorStyle(annotations.color),
          fontWeight: annotations.bold ? 700 : undefined,
          fontStyle: annotations.italic ? "italic" : undefined,
          textDecoration:
            [
              annotations.underline ? "underline" : "",
              annotations.strikethrough ? "line-through" : "",
            ]
              .filter(Boolean)
              .join(" ") || undefined,
        };

        const content = annotations.code ? (
          <code className="rounded bg-gray-100 px-1 py-0.5 font-mono text-sm">
            {text.plain_text}
          </code>
        ) : (
          <span style={style}>{text.plain_text}</span>
        );

        return text.href ? (
          <a
            key={index}
            href={text.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline"
          >
            {content}
          </a>
        ) : (
          <span key={index}>{content}</span>
        );
      })}
    </>
  );
}
