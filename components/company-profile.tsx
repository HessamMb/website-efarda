import { Suspense } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import CompanyMap, { companyNumber } from "./company-map";
import NewsCardsGrid from "@/components/journal/news-cards-grid";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { boardMembers, boardRoles } from "@/data/company-board";
import {
  companies,
  companyAssets,
  companyDirectoryPath,
  companyHref,
} from "@/data/companies";
import { getCompanyNewsCards } from "@/data/published-news";
import { LocaleProvider, type Locale } from "@/i18n/provider";
import "./company-group-page.css";

export type CompanyRouteProps = { params: Promise<{ slug: string }> };

export function companyStaticParams() {
  return companies.map(({ slug }) => ({ slug }));
}

async function getCompany({ params }: CompanyRouteProps) {
  const { slug } = await params;
  const company = companies.find((entry) => entry.slug === slug);
  if (!company) notFound();
  return company;
}

export async function companyMetadata(
  props: CompanyRouteProps,
  locale: Locale,
) {
  const company = await getCompany(props);
  return {
    title: company.name[locale],
    description: company.description[locale],
  };
}

// Portrait numbers match the left-to-right positions in the source PDF.
const portraitsByPage: Record<number, number[]> = {
  3: [1, 2, 3, 4, 5],
  4: [1, 2, 3],
  5: [1, 2, 3, 4],
  6: [2, 3],
  7: [],
  8: [1, 2, 4],
  9: [],
};

type CompanyProfileProps = CompanyRouteProps & { locale: Locale };

export function CompanyProfile(props: CompanyProfileProps) {
  return (
    <Suspense
      fallback={
        <main className="container company-page">
          <p role="status">
            {props.locale === "en"
              ? "Loading company profile…"
              : "در حال بارگذاری اطلاعات شرکت…"}
          </p>
        </main>
      }
    >
      <CompanyProfileContent {...props} />
    </Suspense>
  );
}

async function CompanyProfileContent({ locale, params }: CompanyProfileProps) {
  const company = await getCompany({ params });
  const english = locale === "en";
  const homeHref =
    (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + (english ? "/en/" : "/");
  const members = boardMembers[company.page]
    .map(([fa, en, role], index) => ({
      name: english ? en : fa,
      role,
      portrait: index + 1,
    }))
    .reverse();
  const ceo = members.find((member) => member.role === "ceo");
  const directors = members.filter((member) => member.role !== "ceo");
  const news = getCompanyNewsCards(locale, company.slug);

  function portrait(member: (typeof members)[number], number?: number) {
    const hasPhoto = portraitsByPage[company.page].includes(member.portrait);
    return (
      <div className="company-profile-portrait" aria-hidden="true">
        {hasPhoto ? (
          <Image
            src={`${companyAssets}/portraits/${company.page}-${member.portrait}.webp`}
            alt=""
            fill
            sizes={number ? "64px" : "220px"}
            unoptimized
          />
        ) : (
          <b>{number ? companyNumber(locale, number) : member.name[0]}</b>
        )}
      </div>
    );
  }

  return (
    <LocaleProvider locale={locale}>
      <SiteHeader
        homeHref={homeHref}
        languagePath={companyDirectoryPath + company.slug + "/"}
        companyGroup
        companySlug={company.slug}
      />
      <main className="container company-page company-profile">
        <nav className="company-crumb">
          <a href={companyHref(locale)}>
            {english ? "Our Companies" : "شرکت‌های ما"}
          </a>
          {company.name[locale]}
        </nav>
        <header className="company-panel">
          <div>
            <span>
              {english
                ? "Part of Ertebat Farda Group"
                : "از شرکت‌های گروه ارتباط فردا"}
            </span>
            <h1>{company.name[locale]}</h1>
            <p>{company.description[locale]}</p>
            <a href={company.website} target="_blank" rel="noopener noreferrer">
              {english ? "Visit company website" : "ورود به وب‌سایت شرکت"}
              <ExternalLink size={16} />
            </a>
          </div>
          <CompanyMap locale={locale} company={company} />
        </header>

        {news.length > 0 && (
          <section
            className="company-profile-news"
            aria-labelledby="company-news"
          >
            <h2 id="company-news">{english ? "Company News" : "اخبار شرکت"}</h2>
            <NewsCardsGrid items={news} locale={locale} />
          </section>
        )}

        <section>
          <h2>
            {english
              ? "Leadership and board of directors"
              : "مدیرعامل و اعضای هیئت‌مدیره"}
          </h2>
          <div className="company-profile-leadership">
            {ceo && (
              <section
                className="company-profile-executive"
                aria-labelledby="company-ceo"
              >
                {portrait(ceo)}
                <div>
                  <h2 id="company-ceo">{boardRoles.ceo[locale]}</h2>
                  <p>{ceo.name}</p>
                </div>
              </section>
            )}

            <section
              className="company-profile-board"
              aria-labelledby="company-board"
            >
              <h2 id="company-board">
                {english ? "Board of Directors" : "اعضای هیئت‌مدیره"}
              </h2>
              <ul role="list">
                {directors.map((member, index) => (
                  <li key={member.portrait} data-role={member.role}>
                    {portrait(member, index + 1)}
                    <h3>{member.name}</h3>
                    <p>{boardRoles[member.role][locale]}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </section>
      </main>
      <SiteFooter homeHref={homeHref} />
    </LocaleProvider>
  );
}
