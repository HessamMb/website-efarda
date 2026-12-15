import Image from "next/image";
import { type companies, companyAssets, companyHref, networkCompanies, parentCompany } from "@/data/companies";
import type { Locale } from "@/i18n/provider";

type Company = (typeof companies)[number];

export function CompanyLogo({ company }: { company: Company }) {
  const src = company.slug === "ertebat-farda"
    ? (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/images/header/logo.png"
    : `${companyAssets}/${company.slug}.svg`;
  return <Image src={src} width={220} height={80} alt="" unoptimized />;
}

export default function CompanyMap({
  locale,
  company,
}: {
  locale: Locale;
  company?: Company;
}) {
  return (
    <div className="company-map" aria-hidden={company ? true : undefined}>
      <div className="map-orbit" />
      {company ? (
        <div className="map-logo">
          <CompanyLogo company={company} />
        </div>
      ) : (
        <a
          className="map-logo"
          href={companyHref(locale, parentCompany.slug)}
          aria-label={parentCompany.name[locale]}
        >
          <CompanyLogo company={parentCompany} />
        </a>
      )}
      {!company &&
        networkCompanies.map((entry, index) => {
          const angle = (index * 2 * Math.PI) / networkCompanies.length;
          return (
            <a
              key={entry.slug}
              href={companyHref(locale, entry.slug)}
              aria-label={entry.name[locale]}
              style={{
                left: `${(50 + 37 * Math.sin(angle)).toFixed(3)}%`,
                top: `${(50 - 34 * Math.cos(angle)).toFixed(3)}%`,
              }}
            >
              <CompanyLogo company={entry} />
            </a>
          );
        })}
    </div>
  );
}
