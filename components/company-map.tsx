import Image from "next/image";
import { companies, companyAssets, companyHref } from "@/data/companies";
import type { Locale } from "@/i18n/provider";

type Company = (typeof companies)[number];

export function CompanyLogo({ company }: { company: Company }) {
  return company.logo === "orbit-center" ? (
    <Image
      src={
        (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/images/header/logo.png"
      }
      width={220}
      height={80}
      alt=""
      unoptimized
    />
  ) : (
    <span
      aria-hidden="true"
      style={{ maskImage: `url("${companyAssets}/${company.logo}.webp")` }}
    />
  );
}

export function companyNumber(locale: Locale, value: number) {
  return value.toLocaleString(locale, { minimumIntegerDigits: 2 });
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
      <div className="map-logo">
        <CompanyLogo company={company ?? companies[0]} />
      </div>
      {!company &&
        companies.map((entry, index) => {
          const angle = (index * 2 * Math.PI) / companies.length;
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
              {companyNumber(locale, index + 1)}
              <CompanyLogo company={entry} />
            </a>
          );
        })}
    </div>
  );
}
