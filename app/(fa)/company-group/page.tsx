import { pageAlternates } from "@/app/page-alternates";
import CompanyGroupPage, { companyGroupTitles } from "@/components/company-group-page";

export const metadata = {
  alternates: pageAlternates("fa", "/company-group/"),
  title: companyGroupTitles.fa,
};

export default function Page() {
  return <CompanyGroupPage locale="fa" />;
}
