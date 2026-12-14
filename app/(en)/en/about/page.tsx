import { pageAlternates } from "@/app/page-alternates";
import AboutPage from "@/components/about-page";

export const metadata = {
  alternates: pageAlternates("en", "/about/"),
  title: "About us | Ertebat Farda",
};

export default function Page() {
  return <AboutPage locale="en" />;
}
