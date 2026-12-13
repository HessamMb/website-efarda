import NewsArchive from "@/components/journal/news-archive";
import { getArchiveCards } from "@/data/published-news";

export const metadata = { title: "اخبار و رسانه | ارتباط فردا" };

export default function Page() {
  return <NewsArchive locale="fa" posts={getArchiveCards("fa")} />;
}
