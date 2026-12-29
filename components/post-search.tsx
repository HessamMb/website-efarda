"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { normalizeSearch, searchTerms } from "@/data/post-search";
import { newsHref } from "@/data/post-content";
import type { Locale } from "@/i18n/provider";

type SearchItem = {
  slug: string;
  title: string;
  href: string;
  archiveUrl?: string;
  body: string;
};

function buildIndex(posts: SearchItem[]) {
  return posts.map(({ body, ...post }) => ({
    ...post,
    heading: normalizeSearch(post.title),
    body: normalizeSearch(body),
  }));
}

function searchPosts(index: ReturnType<typeof buildIndex>, words: string[]) {
  return index.flatMap(post => {
    let score = 0;
    for (const word of words) {
      if (post.heading.includes(word)) score += 3;
      else if (!post.body.includes(word)) return [];
    }
    return [{ ...post, score }];
  }).sort((a, b) => b.score - a.score);
}

export function PostSearch({ locale, onOpen }: { locale: Locale; onOpen: () => void }) {
  const { t } = useTranslation();
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState<ReturnType<typeof buildIndex> | null>();
  const words = searchTerms(query);
  const showResults = open && words.length > 0;
  useEffect(() => {
    if (!open || index) return;
    let active = true;
    import("@/data/published-news")
      .then(({ getArchiveCards, getPublishedPost }) => {
        if (!active) return;
        const posts = getArchiveCards(locale).map(({ slug, content, archiveUrl }) => {
          const blocks = getPublishedPost(locale, slug)?.content.blocks ?? [];
          const text = blocks.map(block => "text" in block ? block.text : "").join(" ");
          return {
            slug, title: content.title, archiveUrl,
            body: [content.excerpt, text].join(" "),
            href: archiveUrl ?? (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + newsHref(slug, locale),
          };
        });
        setIndex(buildIndex(posts));
      })
      .catch(() => { if (active) setIndex(null); });
    return () => { active = false; };
  }, [open, locale, index]);
  const results = showResults && index ? searchPosts(index, words) : [];

  return (
    <div className="header-actions" data-open={open}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (event.key === "Escape") {
          if (toggle.current?.offsetWidth) toggle.current.focus();
          else input.current?.focus();
          setOpen(false);
        }
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("input, a"));
          const index = items.indexOf(event.target as HTMLElement);
          if (index < 0 || items.length === 1) return;
          event.preventDefault();
          items[(index + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus();
        }
      }}
    >
      <button ref={toggle} className="search-toggle" aria-expanded={open}
        aria-label={t(open ? "search.close" : "a11y.search")}
        onClick={() => {
          setOpen(!open);
          if (!open) {
            onOpen();
            requestAnimationFrame(() => input.current?.focus());
          }
        }}>
        {open ? <X /> : <Search />}
      </button>
      <form role="search" onSubmit={event => {
        event.preventDefault();
        if (results.length) window.location.assign(results[0].href);
        else input.current?.focus();
      }}>
        <input ref={input} type="search" autoComplete="off"
          aria-label={t("search.placeholder")} placeholder={t("search.placeholder")}
          aria-controls={showResults ? id : undefined}
          value={query} onChange={event => { setQuery(event.target.value); setOpen(true); }}
          onFocus={() => { setOpen(true); onOpen(); }} onClick={() => setOpen(true)} />
        <button aria-label={t("a11y.search")}><Search size={19} /></button>
        {showResults && (
          <div className="post-results" id={id} key={query}>
            <p role="status">{index === null ? t("search.error") : !index ? t("search.loading") : results.length ? t("search.results", { count: results.length }) : t("search.empty")}</p>
            {results.map(({ slug, title, href, archiveUrl }) => (
              <a key={slug} href={href}>
                {title}
                {archiveUrl && <small> · {t("news.originalSource")}</small>}
              </a>
            ))}
          </div>
        )}
      </form>
    </div>
  );
}
