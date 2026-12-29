import Image from "next/image";
import {
  ArrowLeft,
  CreditCard,
  Handshake,
  Network,
  Smartphone,
} from "lucide-react";
import { products as catalog } from "@/data/products";
import { notFound } from "next/navigation";
import { LocaleProvider, type Locale } from "@/i18n/provider";
import { SiteFooter, SiteHeader } from "./site-chrome";
import "./products-page.css";

export function productCategories(locale: Locale) {
  const local = (fa: string, en: string) => (locale === "fa" ? fa : en);
  return [
    {
      slug: "payments",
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
      slug: "digital",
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
    {
      slug: "credit",
      icon: Handshake,
      name: local("فناوری‌های اعتباری", "Credit Technologies"),
      text: local(
        "راهکارهای نوین اعتبار و تأمین مالی، برای دسترسی ساده‌تر به خدمات مالی و فرصت‌های تازه.",
        "New credit and financing solutions that make financial services more accessible.",
      ),
    },
    {
      slug: "solutions",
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
}

export default function ProductsPage({
  locale,
  segments = [],
}: {
  locale: Locale;
  segments?: string[];
}) {
  const local = (fa: string, en: string) => (locale === "fa" ? fa : en);
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const home = base + local("/", "/en/");
  const products = home + "products/";
  const title = local("محصولات و خدمات", "Products and Services");
  const categories = productCategories(locale);
  const [categorySlug, slug] = segments;
  const category = categories.find((item) => item.slug === categorySlug);
  const companies = catalog.filter((item) => item.category === categorySlug);
  const product = companies.find((item) => item.slug === slug);
  if (segments.length > 2 || (categorySlug && !category) || (slug && !product))
    notFound();
  const index = !category;
  const detail = product?.[locale];
  const path = "/products/" + (index ? "" : segments.join("/") + "/");
  const categoryHref = products + categorySlug + "/";
  const images = base + "/images/products/";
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
              {category && (
                <>
                  {" "}
                  /{" "}
                  {detail ? (
                    <a href={categoryHref}>{category.name}</a>
                  ) : (
                    category.name
                  )}
                </>
              )}
              {detail && <> / {detail.name}</>}
            </nav>
            {detail && product && category ? (
              <div className="catalog-row">
                <div>
                  <a href={categoryHref}>{category.name}</a>
                  <h1>{detail.name}</h1>
                  <p>{detail.intro}</p>
                  {!product.hideContact && (
                    <a
                      className="catalog-visit"
                      href={product.website ?? home + "contact/"}
                    >
                      {product.website
                        ? product.websiteLabel?.[locale] ??
                          local("ورود به سایت ", "Visit ") + detail.name
                        : local("تماس با ما", "Contact us")}{" "}
                      <ArrowLeft size={18} />
                    </a>
                  )}
                </div>
                <div className="catalog-logo">
                  {product.logo && (
                    <div className="catalog-logo-frame">
                      <Image
                        src={images + product.logo}
                        fill
                        sizes="250px"
                        loading="eager"
                        alt=""
                      />
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <>
                {" "}
                <h1>{category?.name ?? title}</h1>
                <p>
                  {index
                    ? local(
                        "از پرداخت‌های روزمره تا راهکارهای نوین بانکی؛ با دنیای محصولات و خدمات ارتباط فردا آشنا شوید.",
                        "Explore Ertebat Farda’s products and services, from everyday payments to new banking solutions.",
                      )
                    : category?.text}
                </p>
              </>
            )}
          </div>
        </div>
        {detail && (
          <section className="catalog-about">
            <div className="container catalog-row">
              <div>
                <h2>{detail.heading}</h2>
                <p>{detail.about}</p>
              </div>
              <Image
                src={images + slug + "-about.webp"}
                width={324}
                height={324}
                loading="eager"
                quality={90}
                alt=""
              />
            </div>
          </section>
        )}
        {(!detail || slug === "ghesta") && (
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
                        "محصولات و خدمات این حوزه",
                        "Products and services in this field",
                      )}
              </h2>
              {!detail && (
                <span>
                  {index
                    ? local("۴ حوزه تخصصی", "4 areas of expertise")
                    : local(
                        companies.length.toLocaleString("fa-IR") + " محصول",
                        companies.length + " products",
                      )}
                </span>
              )}
            </div>
            <div className="catalog-grid">
              {index &&
                categories.map(({ icon: Icon, name, text, slug }) => {
                  return (
                    <a
                      key={slug}
                      href={products + slug + "/"}
                      className="catalog-card"
                    >
                      <Icon className="catalog-icon" size={48} />
                      <h3>{name}</h3>
                      <p>{text}</p>

                      <span>
                        {local(
                          "مشاهده محصولات و خدمات",
                          "View products and services",
                        )}{" "}
                        <ArrowLeft size={18} />
                      </span>
                    </a>
                  );
                })}
              {category &&
                !detail &&
                companies.map((item, index) => (
                  <a
                    key={item.slug}
                    href={categoryHref + item.slug + "/"}
                    className="catalog-card catalog-company"
                  >
                    {item.logo && (
                      <Image
                        src={images + item.logo}
                        alt=""
                        loading={index < 2 ? "eager" : "lazy"}
                        width={156}
                        height={96}
                      />
                    )}
                    <h3>{item[locale].name}</h3>
                    <p>{item[locale].intro}</p>
                    <span>
                      {local("آشنایی با ", "About ")}
                      {item[locale].name} <ArrowLeft size={18} />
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
        )}
      </main>
      <SiteFooter homeHref={home} />
    </LocaleProvider>
  );
}
