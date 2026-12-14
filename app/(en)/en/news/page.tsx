import { pageAlternates } from "@/app/page-alternates";
import NewsArchive from "@/components/journal/news-archive";
import { getArchiveCards } from "@/data/published-news";

export const metadata = {
  alternates: pageAlternates("en", "/news/"),
  title: "News and Media | Ertebat Farda",
};

export default function Page() {
  return <NewsArchive locale="en" posts={getArchiveCards("en")} />;
}
