import type { NewsCard } from "@/data/post-content";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function NewsVideo({ content, autoPlay = false }: {
  content: NewsCard["content"];
  autoPlay?: boolean;
}) {
  const { videoSrc, images, title } = content;
  if (!videoSrc) return null;

  return (
    <video
      aria-label={title}
      controls
      playsInline
      autoPlay={autoPlay}
      preload="none"
      poster={images[0] ? base + images[0].src : undefined}
      src={videoSrc.startsWith("/") ? base + videoSrc : videoSrc}
    />
  );
}
