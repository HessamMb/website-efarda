"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";
import { newsHref, type NewsCard } from "@/data/post-content";

export default function JournalSection({ news }: { news: NewsCard[] }) {
  const { t, i18n } = useTranslation();
  const locale = i18n.language === "en" ? "en" : "fa";

  return (
    <section id="journal" className="home-news" aria-labelledby="home-news-title">
      <div className="container">
        <div className="home-news-heading">
          <h2 id="home-news-title">{t("news.tab")}</h2>
          <Link className="button arrow-link" href={locale === "en" ? "/en/news/" : "/news/"}>
            {t("journal.all")}
            <ArrowLeft size={16} />
          </Link>
        </div>
        <div className="home-news-grid">
          {news.map(({ slug, content }) => {
            const cover = content.images[0];
            return (
              <article key={slug}>
                <Link href={newsHref(slug, locale)}>
                  {cover && (
                    <Image
                      src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${cover.src}`}
                      width={cover.width}
                      height={cover.height}
                      alt={cover.alt}
                      sizes="(max-width: 759px) 95vw, (max-width: 1248px) 31vw, 379px"
                    />
                  )}
                  <span className="eyebrow">
                    {t(`home.${slug}.label`, { defaultValue: t(content.categoryKey) })}
                  </span>
                  <h3>{t(`home.${slug}.title`, { defaultValue: content.title })}</h3>
                  <span className="arrow-link">
                    {t("news.read")} <ArrowLeft size={14} />
                  </span>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
