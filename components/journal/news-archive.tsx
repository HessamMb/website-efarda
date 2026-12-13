"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowLeft, Images, Play, Search, X } from "lucide-react";
import { LocaleProvider, type Locale } from "@/i18n/provider";
import { newsHref, postCategories, type NewsCard } from "@/data/post-content";
import { SiteHeader, ContactSection, SiteFooter } from "@/components/site-chrome";
import NewsCardsGrid, { archiveCategory, NewsDate } from "./news-cards-grid";
import NewsGallery from "./news-gallery";
import "./news-archive.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const pageSize = 6;
type Props = { locale: Locale; posts: NewsCard[] };

export default function NewsArchive(props: Props) {
  return (
    <LocaleProvider locale={props.locale}>
      <Archive {...props} />
    </LocaleProvider>
  );
}

function normalize(text: string) {
  return text.toLowerCase().replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[\s‌]+/g, "");
}

function Archive({ locale, posts }: Props) {
  const { t } = useTranslation();
  const home = locale === "fa" ? "/" : "/en/";
  const feature = posts.find(post => !post.archiveUrl && post.content.images.length);
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const results = useRef<HTMLHeadingElement>(null);
  const term = normalize(query);
  const matches = posts.filter(({ content }) =>
    (!category || content.categoryKey === category) &&
    (!term || [content.title, content.excerpt].some(text => normalize(text).includes(term)))
  );
  const pages = Math.ceil(matches.length / pageSize);
  const number = new Intl.NumberFormat(locale);
  return (
    <>
      <SiteHeader homeHref={base + home} newsPage languagePath="/news/" />
      <main className="news-archive">
        <div className="container">
          <nav className="news-breadcrumb" aria-label={t("news.breadcrumb")}>
            <Link href={home}>{t("nav.home")}</Link> / {t("nav.news")}
          </nav>
          <h1>{t("nav.news")}</h1>
          <p>{t("archive.intro")}</p>
          {feature && (
            <Link className="archive-feature" href={newsHref(feature.slug, locale)}>
              <Cover post={feature} featured />
              <div>
                <span className="eyebrow">{t("archive.featured")} / {t(archiveCategory(feature.content.categoryKey))}</span>
                <h2>{feature.content.title}</h2>
                <p>{feature.content.excerpt}</p>
                <NewsDate timestamp={feature.publishedAt} locale={locale} />
                <span className="archive-read">{t("news.read")} <ArrowLeft size={16} /></span>
              </div>
            </Link>
          )}
          <div className="archive-tools">
            <div>
              {["", ...postCategories.filter(key => posts.some(p => p.content.categoryKey === key))].map(key => (
                <button key={key} aria-pressed={category === key} onClick={() => {
                  setCategory(key);
                  setPage(0);
                }}>{t(key ? archiveCategory(key) : "archive.all")}</button>
              ))}
            </div>
            <label>
              <input type="search" aria-label={t("archive.search")} placeholder={t("archive.search")}
                value={query} onChange={event => {
                  setQuery(event.target.value);
                  setPage(0);
                }} />
              <Search size={17} />
            </label>
          </div>
          <h2 ref={results} tabIndex={-1}>{t("archive.latest")}</h2>
          {matches.length ? (
            <NewsCardsGrid archive locale={locale} items={matches.slice(page * pageSize, (page + 1) * pageSize)} />
          ) : <p role="status">{t("archive.empty")}</p>}
          {pages > 1 && (
            <nav className="archive-pages" aria-label={t("archive.pages")}>
              {Array.from({ length: pages }, (_, i) => (
                <button key={i} aria-label={t("archive.page", { number: number.format(i + 1) })}
                  aria-current={page === i ? "page" : undefined} onClick={() => {
                    setPage(i);
                    results.current?.focus({ preventScroll: true });
                    results.current?.scrollIntoView();
                  }}>{number.format(i + 1)}</button>
              ))}
            </nav>
          )}
        </div>
        <MediaShelf posts={posts.filter(p => p.content.images.length > 1)} locale={locale} />
        <MediaShelf posts={posts.filter(p => p.content.videoSrc)} locale={locale} video />
        <ContactSection />
      </main>
      <SiteFooter homeHref={base + home} />
    </>
  );
}

function Cover({ post, featured = false }: { post: NewsCard; featured?: boolean }) {
  const cover = post.content.images[0];
  return cover && (
    <Image src={base + cover.src} alt="" width={cover.width} height={cover.height}
      sizes={featured ? "(max-width: 799px) 95vw, 540px" : "(max-width: 599px) 95vw, 580px"}
      loading={featured ? "eager" : "lazy"} />
  );
}

function MediaShelf({ posts, locale, video = false }: Props & { video?: boolean }) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<NewsCard | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  if (!posts.length) return null;
  const limit = video ? 2 : 3;
  const src = selected?.content.videoSrc;
  return (
    <section className={video ? "archive-media videos" : "archive-media photos"}>
      <div className="container">
        <div className="section-heading">
          <h2>{t(video ? "archive.videos" : "archive.photos")}</h2>
          {posts.length > limit && (
            <button aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
              {t(expanded ? "archive.less" : video ? "archive.allVideos" : "archive.allPhotos")}
            </button>
          )}
        </div>
        <div className="archive-tiles">
          {posts.slice(0, expanded ? posts.length : limit).map(post => (
            <button key={post.slug} aria-haspopup="dialog" onClick={() => {
              setSelected(post);
              dialog.current?.showModal();
            }}>
              <span>
                <Cover post={post} />
                {video ? <Play /> : (
                  <span><Images size={16} />{t("news.photoCount", {
                    count: post.content.images.length,
                    number: new Intl.NumberFormat(locale).format(post.content.images.length),
                  })}</span>
                )}
              </span>
              {post.content.title}
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} aria-label={selected?.content.title} onClose={() => setSelected(null)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <button aria-label={t("archive.close")} onClick={() => dialog.current?.close()}><X /></button>
          {selected && (
            <>
              {video && src
                ? <video controls autoPlay playsInline src={src.startsWith("/") ? base + src : src} />
                : <NewsGallery images={selected.content.images} />}
              <Link href={newsHref(selected.slug, locale)}>{selected.content.title} · {t("news.read")}</Link>
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
