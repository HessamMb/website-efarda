import { pageAlternates } from "@/app/page-alternates";
import AboutPage from "@/components/about-page";

export const metadata = {
  alternates: pageAlternates("fa", "/about/"),
  title: "درباره ما | ارتباط فردا",
};

export default function Page() {
  return <AboutPage locale="fa" />;
}
