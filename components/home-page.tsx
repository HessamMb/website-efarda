"use client";
import type { NewsCard } from "@/data/post-content";
import Image from "next/image";
import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";
import { LocaleProvider, type Locale } from "@/i18n/provider";
import { LinkArrow } from "@/components/home-ui";
import { ContactSection, ProductAreas, /* QuickLinks, */ SiteFooter, SiteHeader } from "@/components/site-chrome";
import messagesSquare from "@/public/images/home/messages-square.svg";
import building from "@/public/images/home/innovation-building.png";
import "./home-sections.css";
import HomeStats from "./home-stats";
import { productHref } from "@/data/products";
import OrbitHero from "@/components/orbit-hero";
import JournalSection from "@/components/journal/journal-section";
import hamrahCard from "@/public/images/products/hamrah-card.webp";
import iranCard from "@/public/images/products/iran-card.webp";
import blockImage from "@/public/images/products/block.webp";
import petServices from "@/public/images/home/pet-services.webp";
import petCard from "@/public/images/home/pet-card.png";
import hamrahCardTransfer from "@/public/images/products/hamrah-card-transfer.webp";
import iranCardPlatinum from "@/public/images/products/iran-card-platinum.webp";
import solutionsImage from "@/public/images/products/solutions.webp";
// import photoSizes from "@/public/images/news/manifest.json";

// const companyPhotos = (["ceo-appointment-team", "finex-meetings", "finex-roundtable", "finex-booth"] as const)
//   .map((name) => ({
//     src: `/images/news/${name}.webp`,
//     ...photoSizes[name],
//   }));

const faqColumns = [
  ["audience", "advantages", "banks"],
  ["organizations", "custom", "integration", "partnership"],
] as const;

function getContent(translate: TFunction, locale: Locale) {
  const products = [
    {
      image: hamrahCard,
      label: translate("brand.hamrah"),
      title: translate("products.hamrah.title"),
      text: translate("products.hamrah.description"),
      href: productHref(locale, "hamrah-card"),
    },
    {
      image: iranCard,
      label: translate("brand.iran"),
      title: translate("products.iran.title"),
      text: translate("products.iran.description"),
      href: productHref(locale, "iran-card"),
    },
    {
      image: blockImage,
      label: translate("brand.fintech"),
      title: translate("products.fintech.title"),
      text: translate("products.fintech.description"),
      href: productHref(locale, "block"),
    },
  ];
  return { products };
}
export default function HomePage({ locale, news }: { locale: Locale; news: NewsCard[] }) {
  return (
    <LocaleProvider locale={locale}>
      <Home news={news} locale={locale} />
    </LocaleProvider>
  );
}
function Home({ news, locale }: { news: NewsCard[]; locale: Locale }) {
  const { t: translate } = useTranslation();
  const { products } = getContent(translate, locale);
  return (
    <>
      <SiteHeader />
      <main>
        <OrbitHero locale={locale} />
        <section className="home-intro" aria-labelledby="home-intro-title">
          <div className="container home-intro-inner">
            <div>
              <h2 id="home-intro-title">{translate("nav.about")}</h2>
              <p>{translate("home.intro.description")}</p>
              <h3>{translate("home.intro.services")}</h3>
              <ul>
                <ProductAreas />
              </ul>
            </div>
            <div className="home-intro-photo">
              <Image src={building} alt={translate("home.intro.image")} sizes="340px" />
            </div>
          </div>
        </section>
        {/* <section className="quick-band">
          <div className="container">
            <QuickLinks />
          </div>
        </section> */}
        <section id="products" className="products container section">
          <div className="section-heading">
            <h2>{translate("products.title")}</h2>
            <LinkArrow href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${locale === "en" ? "/en" : ""}/products/`}>{translate("products.all")}</LinkArrow>
          </div>
          <div className="product-grid">
            {products.map((p) => (
              <article key={p.href}>
                <Image
                  className="photo"
                  src={p.image}
                  alt=""
                  sizes="(max-width: 599px) 92vw, (max-width: 1248px) 31vw, 378px"
                  quality={90}
                />
                <span className="eyebrow">{p.label}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <LinkArrow href={p.href}>
                  {translate("common.learnMore")}
                </LinkArrow>
              </article>
            ))}
          </div>
        </section>
        <section id="solutions" className="solutions">
          <div className="container solutions-layout">
            {/* The text-only layout is temporarily hidden. */}
            <div className="solutions-intro" hidden>
              <span className="eyebrow">{translate("solutions.eyebrow")}</span>
              <h2>{translate("solutions.title")}</h2>
              <div className="accent-line" />
              <p>{translate("solutions.description")}</p>
            </div>
            <article id="hamrah" className="solution solution-one">
              <Image
                className="photo"
                src={hamrahCardTransfer}
                loading="eager"
                alt={translate("images.everyday")}
                sizes="(max-width: 599px) 92vw, (max-width: 1099px) 44vw, 310px"
                quality={90}
              />
              <div>
                <span className="eyebrow">
                  {translate("solutions.hamrah.label")}
                </span>
                <h3>{translate("solutions.hamrah.title")}</h3>
                <p>{translate("solutions.hamrah.description")}</p>
              </div>
            </article>
            <article id="iran" className="solution solution-two">
              <Image
                className="photo"
                src={iranCardPlatinum}
                loading="eager"
                alt={translate("images.flowers")}
                sizes="(max-width: 599px) 92vw, (max-width: 1099px) 44vw, 310px"
                quality={90}
              />
              <div>
                <span className="eyebrow">
                  {translate("solutions.iran.label")}
                </span>
                <h3>{translate("solutions.iran.title")}</h3>
                <p>{translate("solutions.iran.description")}</p>
              </div>
            </article>
            <article className="solution solution-three">
              <Image
                className="photo"
                src={solutionsImage}
                alt={translate("images.solutions")}
                sizes="(max-width: 599px) 92vw, (max-width: 1099px) 44vw, 310px"
                quality={90}
              />
              <div>
                <span className="eyebrow">
                  {translate("solutions.fintech.label")}
                </span>
                <h3>{translate("solutions.fintech.title")}</h3>
                <p>{translate("solutions.fintech.description")}</p>
              </div>
            </article>
            {/* <div className="solutions-end">
              <h4>{translate("solutions.closing")}</h4>
              <LinkArrow href="#contact">
                {translate("solutions.all")}
              </LinkArrow>
            </div> */}
          </div>
        </section>
        <section id="app" className="app-promo container">
          <Image
            className="promo-media"
            src={petServices}
            alt={translate("images.app")}
            sizes="(max-width: 599px) 85vw, (max-width: 899px) 40vw, 324px"
            quality={90}
          />
          <div className="promo-copy">
            <span className="eyebrow">{translate("app.eyebrow")}</span>
            <h2>{translate("app.title")}</h2>
            <p>{translate("app.description")}</p>
            <LinkArrow href={productHref(locale, "pet-card")} className="button light">
              {translate("app.cta")}
            </LinkArrow>
          </div>
          <Image className="promo-card" src={petCard} alt="" unoptimized />
        </section>
        {/*
        <section id="about" className="about">
          <div className="container about-inner">
            <div className="about-copy">
              <span className="eyebrow">{translate("about.eyebrow")}</span>
              <h2>{translate("about.title")}</h2>
              <p>{translate("about.description")}</p>
              <div className="values">
                {[
                  [Sprout, translate("about.values.future")],
                  [Users, translate("about.values.people")],
                  [Sparkles, translate("about.values.simplicity")],
                ].map(([Icon, t]) => {
                  const I = Icon as LucideIcon;
                  return (
                    <div key={String(t)}>
                      <I size={28} strokeWidth={1.4} />
                      <strong>{String(t)}</strong>
                    </div>
                  );
                })}
              </div>
              <LinkArrow href="#contact">{translate("about.cta")}</LinkArrow>
            </div>
            <div className="portraits">
              {companyPhotos.map(({ src, width, height }) => (
                <Image key={src} className="photo" src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`} width={width} height={height} alt="" sizes="(max-width: 599px) 45vw, 164px" />
              ))}
            </div>
            <div className="about-motto">{translate("about.motto")}</div>
          </div>
        </section>
        */}
        <HomeStats locale={locale} />
        <section id="faq" className="faq container section">
          <div className="faq-intro">
            <Image src={messagesSquare} width={30} height={30} alt="" />
            <h2>{translate("faq.title")}</h2>
            <p>{translate("faq.description")}</p>
          </div>
          <div className="questions">
            {faqColumns.map(column => (
              <div className="question-column" key={column[0]}>
                {column.map(key => (
                  <details key={key} name="home-faq" open={key === "audience"}>
                    <summary>{translate(`faq.${key}.question`)}</summary>
                    <p>{translate(`faq.${key}.answer`)}</p>
                  </details>
                ))}
              </div>
            ))}
          </div>
        </section>
        <JournalSection news={news} />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
