import Image from "next/image";
import type { PostBlock, PostWidget } from "@/data/post-content";
import { layoutCss, rowCss, videoUrl, widgetCss } from "@/data/post-layout";

function Widget({ block, id }: { block: PostWidget; id: string }) {
  const style = block.style ? widgetCss(block.style) : undefined;
  switch (block.kind) {
    case "heading":
      return <h2 id={id} style={style}>{block.text}</h2>;
    case "quote":
      return <blockquote style={style}>{block.text}</blockquote>;
    case "list":
      return <ul style={style}>{block.text.split("\n").filter((line) => line.trim()).map((line, i) => <li key={i}>{line.trim()}</li>)}</ul>;
    case "image":
      return (
        <figure style={style}>
          <Image
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${block.image.src}`}
            alt={block.image.alt}
            width={block.image.width}
            height={block.image.height}
            sizes="(max-width: 800px) 100vw, 850px"
            style={block.style?.imageWidth ? { width: `${block.style.imageWidth}%`, display: "inline-block" } : undefined}
          />
        </figure>
      );
    case "video": {
      const src = videoUrl(block.url);
      return src ? (
        <figure style={style}>
          <video
            controls
            playsInline
            preload="none"
            loop={block.loop}
            aria-label={block.title || undefined}
            src={src}
            style={{ aspectRatio: block.style?.ratio ?? "16 / 9" }}
          />
          {block.title && <figcaption>{block.title}</figcaption>}
        </figure>
      ) : null;
    }
    case "divider":
      return <hr style={style} />;
    case "paragraph":
      return <p style={style}>{block.text}</p>;
  }
}

export default function PostBlocks({ blocks }: { blocks: PostBlock[] }) {
  return blocks.map((block, index) => {
    const id = `section-${index + 1}`;
    if (block.kind !== "row") return <Widget key={id} id={id} block={block} />;
    return (
      <div className="post-layout-row" style={{ ...layoutCss(block.style), ...rowCss(block.columns, block.gap) }} key={id}>
        {block.columns.map((column, columnIndex) => (
          <div className="post-layout-column" style={layoutCss(column.style)} key={columnIndex}>
            {column.blocks.map((item, itemIndex) => {
              const widgetId = `${id}-${columnIndex + 1}-${itemIndex + 1}`;
              return <Widget key={widgetId} id={widgetId} block={item} />;
            })}
          </div>
        ))}
      </div>
    );
  });
}
