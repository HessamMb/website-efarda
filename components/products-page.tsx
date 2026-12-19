import Image from "next/image";
import {
  ArrowLeft,
  CreditCard,
  Handshake,
  Network,
  Smartphone,
} from "lucide-react";
import { companyHref } from "@/data/companies";
import { LocaleProvider, type Locale } from "@/i18n/provider";
import { SiteFooter, SiteHeader } from "./site-chrome";
import "./products-page.css";

type Page = "products" | "credit" | "ghesta";

export default function ProductsPage({
  locale,
  page,
}: {
  locale: Locale;
  page: Page;
}) {
  const local = (fa: string, en: string) => (locale === "fa" ? fa : en);
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const home = base + local("/", "/en/");
  const products = home + "products/";
  const credit = products + "credit/";
  const title = local("محصولات و خدمات", "Products and Services");
  const creditTitle = local("فناوری‌های اعتباری", "Credit Technologies");
  const ghesta = local("قسطا", "Ghesta");
  const lendo = local("لندو", "Lendo");
  const creditText = local(
    "راهکارهای نوین اعتبار و تأمین مالی، برای دسترسی ساده‌تر به خدمات مالی و فرصت‌های تازه.",
    "New credit and financing solutions that make financial services more accessible.",
  );
  const ghestaText = local(
    "خرید اعتباری و اقساطی؛ راهکاری برای مدیریت هزینه‌ها و دسترسی آسان‌تر به کالاها و خدمات.",
    "Buy on credit or in installments to manage expenses and access goods and services more easily.",
  );
  const logo = base + "/images/products/ghesta.svg";
  const categories = [
    {
      icon: CreditCard,
      name: local(
        "بانکداری الکترونیک و پرداخت",
        "Electronic Banking and Payments",
      ),
      text: local(
        "راهکارهایی برای پرداخت آسان، امن و سریع؛ از خدمات کارت تا ابزارهای پذیرش و پرداخت.",
        "Fast, secure payments, from card services to merchant payment tools.",
      ),
    },
    {
      icon: Smartphone,
      name: local(
        "بانکداری دیجیتال و پلتفرم‌ها",
        "Digital Banking and Platforms",
      ),
      text: local(
        "زیرساخت‌ها و پلتفرم‌هایی برای خلق تجربه‌های یکپارچه و دسترس‌پذیر در بانکداری دیجیتال.",
        "Infrastructure and platforms for seamless, accessible digital banking.",
      ),
    },
    { icon: Handshake, name: creditTitle, text: creditText, href: credit },
    {
      icon: Network,
      name: local(
        "راهکارهای بانکی و دارایی‌های دیجیتال",
        "Banking Solutions and Digital Assets",
      ),
      text: local(
        "فناوری‌های پیشرو برای تحول خدمات بانکی و توسعه راهکارهای دارایی دیجیتال.",
        "Technologies that transform banking services and support digital assets.",
      ),
    },
  ];
  const companies = [
    {
      name: ghesta,
      text: ghestaText,
      href: credit + "ghesta/",
      image: logo,
      width: 156,
    },
    {
      name: lendo,
      text: local(
        "دسترسی آنلاین به اعتبار و تسهیلات؛ راهکاری برای ساده‌تر شدن تأمین مالی و خرید اقساطی.",
        "Online access to credit and loans for easier financing and installment purchases.",
      ),
      href: companyHref(locale, "lendo"),
      image: base + "/images/company-group/lendo.svg",
      width: 118,
    },
  ];
  const detail = page === "ghesta";
  const index = page === "products";
  const path = index
    ? "/products/"
    : detail
      ? "/products/credit/ghesta/"
      : "/products/credit/";
  return (
    <LocaleProvider locale={locale}>
      <SiteHeader homeHref={home} languagePath={path} />
      <main className="catalog">
        <div className={detail ? "catalog-profile" : "catalog-intro"}>
          <div className="container">
            <nav aria-label={local("مسیر صفحه", "Breadcrumb")}>
              {!detail && (
                <>
                  <a href={home}>{local("خانه", "Home")}</a> /{" "}
                </>
              )}
              {index ? title : <a href={products}>{title}</a>}
              {page === "credit" && <> / {creditTitle}</>}
              {detail && (
                <>
                  {" "}
                  / <a href={credit}>{creditTitle}</a> / {ghesta}
                </>
              )}
            </nav>
            {detail ? (
              <div className="catalog-row">
                <div>
                  <a href={credit}>{creditTitle}</a>
                  <h1>{ghesta}</h1>
                  <p>{ghestaText}</p>
                  <a className="catalog-visit" href="https://ghesta.ir/">
                    {local("ورود به سایت قسطا", "Visit Ghesta")}{" "}
                    <ArrowLeft size={18} />
                  </a>
                </div>
                <div className="catalog-logo">
                  <Image src={logo} width={234} height={78} alt="" />
                </div>
              </div>
            ) : (
              <>
                <h1>{index ? title : creditTitle}</h1>
                <p>
                  {index
                    ? local(
                        "از پرداخت‌های روزمره تا راهکارهای نوین بانکی؛ با دنیای محصولات و خدمات ارتباط فردا آشنا شوید.",
                        "Explore Ertebat Farda’s products and services, from everyday payments to new banking solutions.",
                      )
                    : creditText}
                </p>
              </>
            )}
          </div>
        </div>
        {detail && (
          <section className="catalog-about">
            <div className="container catalog-row">
              <div>
                <h2>{local("درباره قسطا", "About Ghesta")}</h2>
                <h3>
                  {local(
                    "خرید اعتباری و اقساطی",
                    "Credit and installment purchases",
                  )}
                </h3>
                <p>
                  {local(
                    "قسطا راهکاری برای خرید اعتباری و اقساطی است؛ با تمرکز بر مدیریت هزینه‌ها و دسترسی آسان‌تر به کالاها و خدمات.",
                    "Ghesta helps customers manage expenses and access goods and services through credit and installment purchases.",
                  )}
                  <br />
                  {local(
                    "برای آشنایی با خدمات و بررسی شرایط استفاده، به وب‌سایت قسطا مراجعه کنید.",
                    "Visit Ghesta’s website for services and eligibility requirements.",
                  )}
                </p>
              </div>
              <Image
                src={base + "/images/products/credit-shopping.png"}
                width={324}
                height={324}
                alt=""
              />
            </div>
          </section>
        )}
        <section className="container catalog-list">
          <div className="catalog-heading">
            <h2>
              {index
                ? local(
                    "دنیای محصولات و خدمات ما",
                    "Explore our products and services",
                  )
                : detail
                  ? local("خدمات قسطا", "Ghesta services")
                  : local(
                      "شرکت‌های فعال در این حوزه",
                      "Companies in this field",
                    )}
            </h2>
            {!detail && (
              <span>
                {index
                  ? local("۴ حوزه تخصصی", "4 areas of expertise")
                  : local("۲ شرکت", "2 companies")}
              </span>
            )}
          </div>
          <div className="catalog-grid">
            {index &&
              categories.map(({ icon: Icon, name, text, href }) => {
                const Tag = href ? "a" : "article";
                return (
                  <Tag key={name} href={href} className="catalog-card">
                    <Icon className="catalog-icon" size={48} />
                    <h3>{name}</h3>
                    <p>{text}</p>
                    {href && (
                      <span>
                        {local(
                          "مشاهده محصولات و خدمات",
                          "View products and services",
                        )}{" "}
                        <ArrowLeft size={18} />
                      </span>
                    )}
                  </Tag>
                );
              })}
            {page === "credit" &&
              companies.map(({ name, href, image, width, text }) => (
                <a
                  key={name}
                  href={href}
                  className="catalog-card catalog-company"
                >
                  <Image src={image} alt="" width={width} height={78} />
                  <h3>{name}</h3>
                  <p>{text}</p>
                  <span>
                    {local("آشنایی با ", "About ")}
                    {name} <ArrowLeft size={18} />
                  </span>
                </a>
              ))}
            {detail &&
              [
                local("خرید اعتباری", "Buying on credit"),
                local("خرید اقساطی", "Installment purchases"),
              ].map((name, i) => (
                <article className="catalog-card catalog-service" key={name}>
                  <h3>{name}</h3>
                  <p>
                    {i === 0
                      ? local(
                          "برای آشنایی با خدمات خرید اعتباری و جزئیات آن، به وب‌سایت قسطا مراجعه کنید.",
                          "Visit Ghesta for details about buying on credit.",
                        )
                      : local(
                          "اطلاعات و شرایط خرید اقساطی را در وب‌سایت قسطا بررسی کنید.",
                          "Check Ghesta’s website for installment purchase terms.",
                        )}
                  </p>
                </article>
              ))}
          </div>
        </section>
      </main>
      <SiteFooter homeHref={home} />
    </LocaleProvider>
  );
}
