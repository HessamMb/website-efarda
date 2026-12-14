import { pageAlternates } from "@/app/page-alternates";
import CompanyGroupPage, { companyGroupTitles } from "@/components/company-group-page";

export const metadata = {
  alternates: pageAlternates("en", "/company-group/"),
  title: companyGroupTitles.en,
};

export default function Page() {
  return <CompanyGroupPage locale="en" />;
}
