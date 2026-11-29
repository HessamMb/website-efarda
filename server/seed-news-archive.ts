import type { DatabaseSync } from "node:sqlite";
import archive from "@/data/legacy-news.json";
import { newsStaticParams, getPublishedPost } from "@/data/published-news";
import type { Locale } from "@/i18n/provider";
import { postLocales, type PostContent } from "@/data/post-content";
import homeImages from "@/public/images/home/manifest.json";
import newsImages from "@/public/images/news/manifest.json";

const illustrations = {
  building: homeImages.building,
  business: homeImages.business,
  everyday: homeImages.everyday,
  journal: homeImages.journal,
  payment: homeImages.payment,
};

function archiveContent(article: (typeof archive)[number], locale: Locale): PostContent {
  const eventPhoto = Object.hasOwn(newsImages, article.cover) || article.cover === "financial-event-speaker";
  const cover = article.cover === "financial-event-speaker"
    ? { width: 1280, height: 853 }
    : eventPhoto
      ? newsImages[article.cover as keyof typeof newsImages]
      : illustrations[article.cover as keyof typeof illustrations];

  return {
    title: article.title[locale],
    excerpt: article.excerpt[locale],
    categoryKey: `news.category.${article.category}`,
    blocks: article.body?.[locale].map((text) => ({ kind: "paragraph", text })) ?? [],
    images: [{
      src: `/images/${eventPhoto ? "news" : "home"}/${article.cover}.webp`,
      width: cover.width,
      height: cover.height,
      alt: article.imageAlt?.[locale] ?? (eventPhoto
        ? locale === "fa" ? "غرفه ارتباط فردا در فینکس" : "Ertebat Farda’s stand at FINEX"
        : ""),
    }],
    imageNote: eventPhoto ? undefined : locale === "fa" ? "تصویر تزیینی" : "Illustrative image",
    sourceUrl: article.publishSourceLink === false ? undefined : article.sourceUrl,
    isSummary: article.publishSourceLink !== false,
  };
}


export function syncNewsFromMain(db: DatabaseSync) {
  const migration = "sync-public-news-2026-11";
  const migrationExists = db.prepare("SELECT 1 FROM migrations WHERE name = ?");
  if (migrationExists.get(migration)) return;
  const fresh = !migrationExists.get("initial-news");

  const insertPost = db.prepare("INSERT OR IGNORE INTO posts (slug, created_at) VALUES (?, ?)");
  const insertTranslation = db.prepare(`
    INSERT INTO translations (slug, locale, draft, published, published_at) VALUES (?, ?, ?, ?, ?)
  `);
  const updateSeed = db.prepare(`
    UPDATE translations SET draft = ?, published = ?, published_at = ?, revision = revision + 1
    WHERE slug = ? AND locale = ? AND draft = published
      AND json_extract(published, '$.sourceUrl') = ?
      AND (revision = 1 OR (revision = 2 AND slug IN ('co-banking', 'ceo-appointment')))
  `);
  const keepAsDraft = db.prepare(`
    UPDATE translations SET published = NULL, published_at = NULL, revision = revision + 1
    WHERE slug = ? AND locale = ? AND revision = 1 AND draft = published AND published = ?
  `);

  for (const article of archive) {
    const date = Date.parse(new URL(article.sourceUrl).pathname.slice(1, 11).replaceAll("/", "-") + "T12:00:00Z");
    if (fresh) insertPost.run(article.slug, date);
    for (const locale of postLocales) {
      const post = getPublishedPost(locale, article.slug);
      if (post) {
        const snapshot = JSON.stringify(post.content);
        if (fresh) insertTranslation.run(article.slug, locale, snapshot, snapshot, post.publishedAt);
        else updateSeed.run(snapshot, snapshot, post.publishedAt, article.slug, locale, article.sourceUrl);
      } else {
        const draft = JSON.stringify(archiveContent(article, locale));
        if (fresh) insertTranslation.run(article.slug, locale, draft, null, null);
        else keepAsDraft.run(article.slug, locale, draft);
      }
    }
  }

  if (fresh) {
    const archiveSlugs = new Set(archive.map(({ slug }) => slug));
    for (const { id } of newsStaticParams()) {
      if (archiveSlugs.has(id)) continue;
      insertPost.run(id, 0);
      for (const locale of postLocales) {
        const post = getPublishedPost(locale, id);
        if (!post) continue;
        const snapshot = JSON.stringify(post.content);
        insertTranslation.run(id, locale, snapshot, snapshot, post.publishedAt);
      }
    }
  }

  db.prepare("INSERT INTO migrations (name) VALUES (?)").run(migration);
}
