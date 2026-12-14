import { pageAlternates } from "@/app/page-alternates";
import NewsArchive from "@/components/journal/news-archive";
import { getArchiveCards } from "@/data/published-news";

export const metadata = {
  alternates: pageAlternates("fa", "/news/"),
  title: "اخبار و رسانه | ارتباط فردا",
};

export default function Page() {
  return <NewsArchive locale="fa" posts={getArchiveCards("fa")} />;
}
