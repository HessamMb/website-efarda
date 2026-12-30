"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { LocaleProvider, type Locale } from "@/i18n/provider";
import { ContactSection, SiteFooter, SiteHeader } from "@/components/site-chrome";
import "./about-page.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const aboutTitles = {
  fa: "درباره ما",
  en: "About us",
};

const COPY = {
  fa: {
    crumbAria: "مسیر صفحه",
    heroEyebrow: "درباره ارتباط فردا",
    heroTitle: "آشنایی با ارتباط فردا",
    heroAlt: "نمای ساختمان ارتباط فردا با نورپردازی سبز",
    intro: [
      "هلدینگ ارتباط فردا، مجموعه‌ای تخصصی در حوزه فناوری‌های مالی، بانکداری و اقتصاد دیجیتال است که با بهره‌گیری از ظرفیت شرکت‌های تخصصی، زیرساخت‌های فناورانه، پلتفرم‌های دیجیتال و سرمایه انسانی توانمند، به طراحی، توسعه و ارائه راهکارهای نوآورانه برای بانک‌ها، نهادهای مالی، سازمان‌ها، کسب‌وکارها و افراد می‌پردازد.",
      "ارتباط فردا با ایجاد زیست‌بومی یکپارچه از خدمات پرداخت، بانکداری دیجیتال، فناوری‌های اعتباری و راهکارهای نوین مالی، در مسیر تسهیل تعاملات اقتصادی، توسعه دسترسی به خدمات مالی و خلق ارزش پایدار برای ذی‌نفعان خود حرکت می‌کند.",
    ],
    purpose: "فلسفه وجودی",
    purposeTitle: "خلق ارزش برای ارتقای کیفیت زندگی",
    philosophy: [
      "ما بر این باوریم که فناوری، زمانی ارزشمند است که به بهبود کیفیت زندگی افراد، افزایش توانمندی کسب‌وکارها و توسعه پایدار اقتصاد منجر شود.",
      "ارتباط فردا با پیوند میان فناوری، خدمات مالی و نوآوری، در مسیر ساخت آینده‌ای گام برمی‌دارد که در آن دسترسی به خدمات مالی فراگیرتر، تعاملات اقتصادی هوشمندانه‌تر و فرصت‌های رشد و خلق ارزش برای همگان گسترده‌تر باشد.",
      "فلسفه وجودی ما، تبدیل ظرفیت‌های فناوری به ارزش واقعی، پایدار و اثرگذار برای افراد، سازمان‌ها و جامعه است.",
    ],
    statNumber: "۱۵",
    statLabel: "سال تجربه، رو به افق‌های تازه",
    statNote: "همراه امروز، در ارتباط با فردا",
    missionsTitle: "ماموریت ها",
    missions: [
      "ارائه راهکارهای نوآورانه",
      "مبتنی بر فناوری و متناسب با نیاز بازار در حوزه مالی",
      "به‌ صورت امن",
      "یکپارچه و گسترده",
    ],
    visionTitle: "چشم‌انداز",
    vision: "خلق اکوسیستمی یکپارچه و فراگیر از فین‌تک، بانکداری و راهکارهای فناورانه مالی با کیفیت و تجربه‌ای منحصربه‌فرد برای همه مشتریان کشور",
    visionAlt: "نمای سه‌بعدی ساختمان‌های شیشه‌ای با نورپردازی سبز",
  },
  en: {
    crumbAria: "Breadcrumb",
    heroEyebrow: "About Ertebat Farda",
    heroTitle: "Get to know Ertebat Farda",
    heroAlt: "Ertebat Farda building illuminated in green",
    intro: [
      "Ertebat Farda is a holding company specialising in financial technology, banking and the digital economy. Our specialist companies and teams use digital platforms and technology infrastructure to design, develop and deliver innovative solutions for banks, financial institutions, organisations, businesses and individuals.",
      "By bringing payments, digital banking, credit technology and new financial services together, we make transactions easier, expand access to financial services and create lasting value for our stakeholders.",
    ],
    purpose: "Our purpose",
    purposeTitle: "Creating value that improves quality of life",
    philosophy: [
      "We believe technology matters when it improves people’s lives, helps businesses do more and supports sustainable economic growth.",
      "We bring technology, financial services and innovation together to make finance more accessible, enable smarter transactions and open up more opportunities for everyone to grow and create value.",
      "Our purpose is to turn the potential of technology into lasting benefits for individuals, organisations and society.",
    ],
    statNumber: "15",
    statLabel: "years of experience, looking ahead",
    statNote: "Here today, connected to tomorrow",
    missionsTitle: "Our missions",
    missions: [
      "Deliver innovative solutions",
      "Use technology to meet the needs of the financial market",
      "Keep services secure",
      "Integrate services and expand their reach",
    ],
    visionTitle: "Our vision",
    vision: "To build an integrated, inclusive ecosystem of fintech, banking and financial technology solutions that gives every customer across the country high-quality services and a distinctive experience.",
    visionAlt: "3D illustration of glass buildings illuminated in green",
  },
} as const;

export default function AboutPage({ locale }: { locale: Locale }) {
  return (
    <LocaleProvider locale={locale}>
      <AboutDocument locale={locale} />
    </LocaleProvider>
  );
}

function AboutDocument({ locale }: { locale: Locale }) {
  const { t: translate } = useTranslation();
  const copy = COPY[locale];
  const homeHref = basePath + (locale === "en" ? "/en/" : "/");
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>(".cp-reveal"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [locale]);

  return (
    <div className="about-page" ref={rootRef}>
      <SiteHeader homeHref={homeHref} aboutPage />
      <main>
        <nav id="top" className="container cp-crumbs" aria-label={copy.crumbAria}>
          <a href={homeHref}>{translate("nav.home")}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{aboutTitles[locale]}</span>
        </nav>

        <section className="container cp-hero">
          <div className="cp-reveal">
            <span className="eyebrow">{copy.heroEyebrow}</span>
            <h1>{copy.heroTitle}</h1>
            {copy.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="cp-hero-media cp-reveal">
            <Image
              src={basePath + "/images/about/building.jpg"}
              alt={copy.heroAlt}
              width={4096}
              height={1710}
              sizes="(max-width: 900px) 194vw, 1072px"
              quality={90}
              loading="eager"
            />
          </div>
        </section>

        <section className="cp-purpose">
          <div className="container cp-purpose-inner">
            <div className="cp-reveal">
              <h2>{copy.purpose}<span>{copy.purposeTitle}</span></h2>
              {copy.philosophy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="cp-stat cp-reveal">
              <strong>{copy.statNumber}</strong>
              <span>{copy.statLabel}</span>
              <small>{copy.statNote}</small>
            </div>
          </div>
        </section>

        <section className="cp-missions">
          <div className="container">
            <h2>{copy.missionsTitle}</h2>
            <p>{copy.vision}</p>
            <ol>
              {copy.missions.map((mission) => (
                <li className="cp-reveal" key={mission}>
                  {mission}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="container cp-vision">
          <div className="cp-reveal">
            <h2>{copy.visionTitle}</h2>
            <p>{copy.vision}</p>
          </div>
          <Image
            className="cp-reveal"
            src={basePath + "/images/about/vision-campus.webp"}
            alt={copy.visionAlt}
            loading="eager"
            width={1536}
            height={1024}
            sizes="(max-width: 900px) 100vw, 368px"
            quality={90}
          />
        </section>

        <ContactSection />
      </main>
      <SiteFooter homeHref={homeHref} />
    </div>
  );
}