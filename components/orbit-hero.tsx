import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowDownLeft, ArrowDownRight } from "lucide-react";
import { companies, companyAssets, companyHref } from "@/data/companies";
import type { Locale } from "@/i18n/provider";
import "./orbit-hero.css";

const [parent, ...subsidiaries] = companies;
const tracks = [
  { name: "inner", entries: subsidiaries.slice(0, 2), offset: 0.20 },
  { name: "outer", entries: subsidiaries.slice(2), offset: 0.08 },
];

export default function OrbitHero({ locale }: { locale: Locale }) {
  const english = locale === "en";
  const Arrow = english ? ArrowDownRight : ArrowDownLeft;

  return (
    <section className="orbit-hero container" aria-labelledby="orbit-hero-title">
      <div className="orbit-hero-copy">
        <h1 id="orbit-hero-title">{english ? "Ertebat Farda Group" : "گروه ارتباط فردا"}</h1>
        <p>
          {english
            ? "Discover our companies and their work across digital banking, payments and financial technology."
            : "با شرکت‌های گروه و فعالیتشان در بانکداری دیجیتال، پرداخت و فناوری مالی آشنا شوید."}
        </p>
        <a className="orbit-hero-directory" href={companyHref(locale)}>
          {english ? "Our companies" : "شرکت‌های ما"}
          <Arrow size={18} aria-hidden="true" />
        </a>
      </div>

      <div className="orbit-hero-visual">
        <label className="orbit-hero-pause">
          <input type="checkbox" />
          {english ? "Pause motion" : "توقف حرکت"}
        </label>
        <div className="orbit-hero-stage" role="group" aria-label={english ? "Group companies diagram" : "منظومهٔ شرکت‌های گروه"}>
          <div className="orbit-hero-system">
            {tracks.map(({ name, entries, offset }) => (
              <div className={`orbit-hero-track orbit-hero-track-${name}`} key={name}>
                {entries.map((company, index) => {
                  const phase = index / entries.length + offset;
                  return (
                    <div className="orbit-hero-position" key={company.slug} style={{ "--orbit-phase": `${phase}turn` } as CSSProperties}>
                      <div className="orbit-hero-carriage">
                        <a
                          className="orbit-hero-planet"
                          href={companyHref(locale, company.slug)}
                          aria-label={company.name[locale]}
                        >
                          <Image src={`${companyAssets}/${company.logo}.webp`} alt="" fill loading="eager" unoptimized />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
            <a
              className="orbit-hero-planet orbit-hero-center"
              href={companyHref(locale, parent.slug)}
              aria-label={parent.name[locale]}
            >
              <Image src={`${companyAssets}/${parent.logo}.webp`} alt="" fill loading="eager" unoptimized />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
