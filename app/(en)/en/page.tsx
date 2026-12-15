import HomePage from "@/components/home-page";
import { getHomeNewsCards } from "@/data/published-news";

export default function Page() {
  const news = getHomeNewsCards("en");
  return <HomePage locale="en" news={news} />;
}
