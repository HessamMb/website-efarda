import NewsArchive from "@/components/journal/news-archive";
import { getArchiveCards } from "@/data/published-news";

export const metadata = { title: "News and Media | Ertebat Farda" };

export default function Page() {
  return <NewsArchive locale="en" posts={getArchiveCards("en")} />;
}
