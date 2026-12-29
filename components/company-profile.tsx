import { pageAlternates } from "@/app/page-alternates";
import { Suspense } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import CompanyDescription from "./company-description";
import CompanyMap from "./company-map";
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
    alternates: pageAlternates(locale, companyDirectoryPath + company.slug + "/"),
    description: company.description[locale],
  };
}

type CompanyProfileProps = CompanyRouteProps & { locale: Locale };

export function CompanyProfile(props: CompanyProfileProps) {
  return (
    <Suspense
      fallback={
        <main className="container company-page" aria-busy="true">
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
  const members = boardMembers[company.slug].map(([fa, en, role, portrait]) => ({
    name: english ? en : fa,
    role,
    portrait,
  }));
  const ceo = members.find(({ role }) => role === "ceo" || role === "ceoMember" || role === "ceoViceChair");
  const directors = members.filter((member) => member !== ceo);
  const news = getCompanyNewsCards(locale, company.slug);

  function portrait(member: (typeof members)[number], isDirector = false) {
    return (
      <div className="company-profile-portrait" aria-hidden="true">
        {member.portrait ? (
          <Image
            src={`${companyAssets}/portraits/${member.portrait}.webp`}
            alt=""
            fill
            sizes={isDirector ? "64px" : "220px"}
            unoptimized
          />
        ) : (
          <Image
            className="company-profile-avatar"
            src={`${companyAssets}/avatar.svg`}
            alt=""
            width={30}
            height={38}
          />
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
        <header className="company-panel" data-company={company.slug}>
          <div>
            <span>
              {company.legalName[locale] === company.name[locale]
                ? (english ? "Part of Ertebat Farda Group" : "از شرکت‌های گروه ارتباط فردا")
                : company.legalName[locale]}
            </span>
            <h1>{company.name[locale]}</h1>
            <CompanyDescription
              key={company.slug}
              expandLabel={company.slug === "segal" ? "بیشتر بخوانید" : undefined}
              text={company.description[locale]}
              locale={locale}
            />
            {company.website && (
              <a href={company.website} target="_blank" rel="noopener noreferrer">
                {"websiteLabel" in company
                  ? company.websiteLabel[locale]
                  : english ? "Visit company website" : "ورود به وب‌سایت شرکت"}
                <ExternalLink size={16} />
              </a>
            )}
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

        {members.length > 0 && (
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
                    <h2 id="company-ceo">{boardRoles[ceo.role][locale]}</h2>
                    {ceo.name && <p>{ceo.name}</p>}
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
                    <li key={member.name || index} data-role={member.role}>
                      {portrait(member, true)}
                      {member.name && <h3>{member.name}</h3>}
                      <p>{boardRoles[member.role][locale]}</p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </section>
        )}
      </main>
      <SiteFooter homeHref={homeHref} />
    </LocaleProvider>
  );
}
