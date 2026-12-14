import { pageAlternates } from "@/app/page-alternates";
import ContactPage from "@/components/contact-page";

export const metadata = {
  alternates: pageAlternates("en", "/contact/"),
  title: "Contact us | Ertebat Farda",
};

export default function Page() {
  return <ContactPage locale="en" />;
}
