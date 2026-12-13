import Link from "next/link";
import { useTranslation } from "react-i18next";
import type { Locale } from "@/i18n/provider";
import "./home-stats.css";

const columns = [["years", "users"], ["companies", "transactions"]] as const;

export default function HomeStats({ locale }: { locale: Locale }) {
  const { t } = useTranslation();
  return (
    <section className="home-stats" aria-labelledby="stats-heading">
      <div className="container home-stats-layout">
        <div className="home-stats-intro">
          <span>{t("stats.eyebrow")}</span>
          <h2 id="stats-heading">
            {t("stats.title")}<br />{t("stats.future")}
          </h2>
          <p>{t("stats.description")}</p>
          <div className="home-stats-actions">
            <a href="#products">
              {t("stats.products")} <span aria-hidden>{locale === "fa" ? "←" : "→"}</span>
            </a>
            <Link href={locale === "fa" ? "/about" : "/en/about"}>
              {t("stats.about")}
            </Link>
          </div>
        </div>
        <div className="home-stats-cards">
          {columns.map((column) => (
            <dl key={column[0]}>
              {column.map((key) => (
                <div key={key} className={`home-stats-card home-stats-${key}`}>
                  <dt>
                    <span className="home-stats-icon" aria-hidden />
                    <div>
                      {t(`stats.${key}.label`)}
                      <small>{t(`stats.${key}.caption`)}</small>
                    </div>
                  </dt>
                  <dd>
                    {t(`stats.${key}.value`)}
                    {(key === "users" || key === "transactions") && <span>+</span>}
                  </dd>
                </div>
              ))}
            </dl>
          ))}
        </div>
      </div>
    </section>
  );
}
