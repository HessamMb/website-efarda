"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";
import { newsHref, type NewsCard } from "@/data/post-content";
import type { Locale } from "@/i18n/provider";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function NewsCardsGrid({ items, locale, archive = false }: { items: NewsCard[]; locale: Locale; archive?: boolean }) {
  const { t } = useTranslation();

  return (
    <div className="news-related-grid">
      {items.map(({ slug, content, publishedAt, archiveUrl }) => {
        const cover = content.images[0];
        return (
          <article key={slug} className={archiveUrl ? "archive-summary" : undefined}>
            <Link href={archiveUrl ?? newsHref(slug, locale)}>
              {cover && (
                <Image
                  src={basePath + cover.src}
                  alt=""
                  width={cover.width}
                  height={cover.height}
                  sizes="(max-width: 599px) 90vw, (max-width: 1000px) 45vw, 380px"
                />
              )}
              <span className="eyebrow">{t(archive ? archiveCategory(content.categoryKey) : content.categoryKey)}</span>
              <h3>{content.title}</h3>
              {archive && (
                <>
                  <p>{content.excerpt}</p>
                  <NewsDate timestamp={publishedAt} locale={locale} />
                </>
              )}
              <span className="arrow-link">{t(archiveUrl ? "news.originalSource" : "news.read")} <ArrowLeft size={16} /></span>
            </Link>
          </article>
        );
      })}
    </div>
  );
}

export function archiveCategory(key: string) {
  return key === "news.category.general" ? key : key.replace("news.category.", "archive.");
}

export function NewsDate({ timestamp, locale }: { timestamp?: number | null; locale: Locale }) {
  if (!timestamp) return null;
  return (
    <time dateTime={new Date(timestamp).toISOString()}>
      {new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "Asia/Tehran" }).format(timestamp)}
    </time>
  );
}
