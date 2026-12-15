import { ArrowUpLeft } from "lucide-react";
import { networkCompanies, parentCompany, companyDirectoryPath, companyHref } from "@/data/companies";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { LocaleProvider, type Locale } from "@/i18n/provider";
import CompanyMap, { CompanyLogo } from "./company-map";
import "./company-group-page.css";

export const companyGroupTitles = { fa: "شرکت‌های ما", en: "Our Companies" };

export default function CompanyGroupPage({ locale }: { locale: Locale }) {
  const english = locale === "en";
  const homeHref =
    (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + (english ? "/en/" : "/");
  const count = networkCompanies.length.toLocaleString(locale);

  return (
    <LocaleProvider locale={locale}>
      <SiteHeader
        homeHref={homeHref}
        languagePath={companyDirectoryPath}
        companyGroup
      />
      <main className="container company-page">
        <nav className="company-crumb">
          <a href={homeHref}>{english ? "Home" : "خانه"}</a>
          <strong>{companyGroupTitles[locale]}</strong>
        </nav>
        <h1>{companyGroupTitles[locale]}</h1>
        <p>
          {english
            ? "Meet the Ertebat Farda group and explore its network."
            : "با شرکت‌های گروه ارتباط فردا آشنا شوید و نمای کلی شبکه را ببینید."}
        </p>
        <section>
          <header className="directory-heading">
            <div>
              <h2>{english ? "Company directory" : "فهرست شرکت‌ها"}</h2>
              <p>
                {english
                  ? "Select a company to view its profile."
                  : "برای مشاهدهٔ معرفی هر شرکت، آن را انتخاب کنید."}
              </p>
            </div>
            <b>
              {count} {english ? "companies" : "شرکت"}
            </b>
          </header>
          <div className="company-directory">
            <a className="parent-company" href={companyHref(locale, parentCompany.slug)}>
              <div>
                <CompanyLogo company={parentCompany} />
              </div>
              <h3>{parentCompany.legalName[locale]}</h3>
              <strong>
                {english ? "Company profile" : "معرفی شرکت"}{" "}
                <ArrowUpLeft size={16} />
              </strong>
            </a>
            <ol role="list">
              {networkCompanies.map((company) => (
                <li key={company.slug}>
                  <a href={companyHref(locale, company.slug)}>
                    <div>
                      <CompanyLogo company={company} />
                    </div>
                    <h3>{company.legalName[locale]}</h3>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="company-panel network-panel">
          <div>
            <span>
              {english ? "Ertebat Farda network" : "شبکه ارتباط فردا"}
            </span>
            <h2>{english ? "Companies at a glance" : "شرکت‌ها در یک نگاه"}</h2>
            <p>
              {english
                ? "Select a logo to explore the company."
                : "برای آشنایی با هر شرکت، لوگوی آن را انتخاب کنید."}
            </p>
            <div>
              <b>{count}</b>{" "}
              {english ? "companies in the network" : "شرکت در شبکه"}
            </div>
          </div>
          <CompanyMap locale={locale} />
        </section>
      </main>
      <SiteFooter homeHref={homeHref} />
    </LocaleProvider>
  );
}
