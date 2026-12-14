import { pageAlternates } from "@/app/page-alternates";
import ContactPage from "@/components/contact-page";

export const metadata = {
  alternates: pageAlternates("fa", "/contact/"),
  title: "تماس با ما | ارتباط فردا",
};

export default function Page() {
  return <ContactPage locale="fa" />;
}
