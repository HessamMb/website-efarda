"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { LocaleProvider, type Locale } from "@/i18n/provider";
import { LinkArrow, Photo } from "@/components/home-ui";
import { ContactSection, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { companyHref } from "@/data/companies";
import "./about-page.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const aboutTitles = {
  fa: "درباره ما",
  en: "About us",
};

const COPY = {
  fa: {
    crumbAria: "مسیر صفحه",
    heroEyebrow: "درباره ارتباط فردا:",
    heroTitle: "ارتباطی برای امروز، نگاهی به فردا",
    heroText:
      "ما در گروه ارتباط فردا، با رویکرد نوآوری در فناوری مالی، بانکداری و پرداخت‌های مالی، در کنار شما هستیم.",
    heroCta: "گفت‌وگو با ارتباط فردا",
    heroAlt: "ساختمان ارتباط فردا در پارک فناوری پردیس",
    storyTitle: "داستان ما، از زندگی شروع می‌شود",
    storyText:
      "از روزهایی که «پرداخت» برای مردم چیزی فراتر از یک تراکنش ساده نبود، تا امروز که فناوری مالی به بخشی از زندگی روزمره تبدیل شده است؛ همراه کارت، ایران کارت و راهکارهای فناوری مالی ما کوشیده‌اند میان تجربه‌های مالی و زندگی واقعی آدم‌ها پیوند برقرار کنند. باور داریم هر راهکار تازه باید از یک نیاز واقعی آغاز شود و به ساده‌تر شدن زندگی بینجامد.",
    statNumber: "۱۵",
    statLabel: "سال تجربه، رو به افق‌های تازه",
    statNote: "همراه امروز، در ارتباط با فردا",
    valuesTitle: "آنچه مسیر ما را روشن می‌کند",
    valuesSub: "سه اصلی که هر تصمیم ما را شکل می‌دهد",
    values: [
      {
        title: "ساده‌سازی تجربه",
        text: "می‌کوشیم پیچیدگی فناوری را به تجربه‌هایی روان، روشن و قابل اعتماد تبدیل کنیم؛ تا هرکس بتواند با آسودگی از خدمات مالی استفاده کند.",
      },
      {
        title: "توجه به انسان",
        text: "هر راهکار را از نیاز واقعی آدم‌ها آغاز می‌کنیم؛ به تفاوت‌ها احترام می‌گذاریم و دسترسی را برای همه ممکن می‌سازیم.",
      },
      {
        title: "نگاه رو به آینده",
        text: "از امروز به فردا می‌نگریم؛ با پایش روندها و آزمودن ایده‌های تازه، راهکارهایی می‌سازیم که پاسخگوی نیازهای فردا باشند.",
      },
    ],
    solutionsEyebrow: "دنیای محصولات",
    solutionsTitle: "یک نگاه مشترک، راهکارهایی برای زندگی",
    solutionsSub: "از پرداخت روزمره تا مدیریت مالی، هر راهکار ما برای ساده‌تر کردن زندگی طراحی شده است.",
    solutionsHamrah:
      "انتقال وجه، خرید شارژ و بسته، پرداخت قبض و مدیریت کارت‌ها؛ همراه کارت، همراه لحظه‌های شما.",
    solutionsIran:
      "کارت هدیه و کارت‌های اعتباری ایران کارت؛ برای قدردانی، هدیه دادن و مدیریت هزینه‌های سازمانی.",
    solutionsFintech:
      "زیرساخت‌های پرداخت، بانکداری باز و احراز هویت؛ برای کسب‌وکارهایی که می‌خواهند سریع‌تر و مطمئن‌تر رشد کنند.",
    solutionsCtaDiscover: "کشف این راهکار",
    solutionsCtaMeet: "آشنایی با راهکارها",
    careersEyebrow: "همکاری با ما",
    careersTitle: "فردای بهتر، با همراهی ساخته می‌شود",
    careersText:
      "اگر به ساختن تجربه‌های مالی ساده‌تر علاقه دارید، یا ایده‌ای برای همکاری دارید، خوشحال می‌شویم صدای شما را بشنویم.",
    careersCta: "گفت‌وگو برای همکاری",
    careersAlt: "گفت‌وگوی دو همکار پشت میز، با لپ‌تاپ و دفترچه یادداشت",
    careersSubject: "درخواست همکاری شغلی",
    partnershipSubject: "گفت‌وگو برای همکاری",
  },
  en: {
    crumbAria: "Breadcrumb",
    heroEyebrow: "About Ertebat Farda:",
    heroTitle: "A connection for today, a look at tomorrow",
    heroText:
      "At Ertebat Farda Group we stand beside you with an innovation-first approach to financial technology, banking and payments.",
    heroCta: "Talk to Ertebat Farda",
    heroAlt: "Ertebat Farda building at Pardis Technology Park",
    storyTitle: "Our story begins with life",
    storyText:
      "From the days when a payment was nothing more than a simple transaction, to today where financial technology is part of everyday life; Hamrah Card, Iran Card and our fintech solutions have worked to connect financial experiences with real human life. We believe every new solution must start from a real need and end in a simpler life.",
    statNumber: "15",
    statLabel: "years of experience, toward new horizons",
    statNote: "Here today, connected to tomorrow",
    valuesTitle: "What lights our path",
    valuesSub: "Three principles behind every decision we make",
    values: [
      {
        title: "Simplifying the experience",
        text: "We turn the complexity of technology into smooth, clear and trustworthy journeys, so everyone can use financial services with ease.",
      },
      {
        title: "Putting people first",
        text: "Every solution starts from a real human need; we respect differences and make access possible for everyone.",
      },
      {
        title: "Looking ahead",
        text: "We look from today toward tomorrow; by watching trends and testing new ideas, we build solutions that answer tomorrow's needs.",
      },
    ],
    solutionsEyebrow: "Our products",
    solutionsTitle: "One shared vision, solutions for life",
    solutionsSub: "From everyday payments to money management, every solution we build is designed to make life simpler.",
    solutionsHamrah:
      "Transfers, top-ups, bill payments and card management; Hamrah Card, the companion of your everyday moments.",
    solutionsIran:
      "Gift cards and credit cards from Iran Card; for appreciation, gifting and managing organisational expenses.",
    solutionsFintech:
      "Payment infrastructure, open banking and identity verification; for businesses that want to grow faster and with confidence.",
    solutionsCtaDiscover: "Discover this solution",
    solutionsCtaMeet: "Meet the solutions",
    careersEyebrow: "Work with us",
    careersTitle: "A better tomorrow is built together",
    careersText:
      "If you care about building simpler financial experiences, or have a partnership idea, we would love to hear from you.",
    careersCta: "Start a partnership conversation",
    careersAlt: "Two colleagues talking at a desk with a laptop and a notebook",
    careersSubject: "Careers inquiry",
    partnershipSubject: "Partnership inquiry",
  },
} as const;

const VALUE_NUMBERS = { fa: ["۰۱", "۰۲", "۰۳"], en: ["01", "02", "03"] } as const;

export default function ContactPage({ locale }: { locale: Locale }) {
  return (
    <LocaleProvider locale={locale}>
      <ContactDocument locale={locale} />
    </LocaleProvider>
  );
}

function ContactDocument({ locale }: { locale: Locale }) {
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

  const solutions = [
    {
      title: translate("brand.hamrah"),
      text: copy.solutionsHamrah,
      href: companyHref(locale, "pipa"),
      cta: copy.solutionsCtaDiscover,
    },
    {
      title: translate("brand.iran"),
      text: copy.solutionsIran,
      href: companyHref(locale, "behin-farda"),
      cta: copy.solutionsCtaDiscover,
    },
    {
      title: translate("footer.fintech"),
      text: copy.solutionsFintech,
      href: companyHref(locale, "finnotech"),
      cta: copy.solutionsCtaMeet,
    },
  ];
  const mailto = (subject: string) => `mailto:info@efarda.ir?subject=${encodeURIComponent(subject)}`;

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
            <p>{copy.heroText}</p>
            <LinkArrow href="#contact" className="button">
              {copy.heroCta}
            </LinkArrow>
          </div>
          <div className="cp-hero-media cp-reveal">
            <Image
              className="photo"
              src={basePath + "/images/about/ertebat-farda.jpg"}
              alt={copy.heroAlt}
              width={3969}
              height={3319}
              sizes="(max-width: 900px) 100vw, (max-width: 1250px) 45vw, 536px"
              quality={90}
              loading="eager"
            />
          </div>
        </section>

        <section className="cp-story">
          <div className="container cp-story-inner">
            <div className="cp-reveal">
              <h2>{copy.storyTitle}</h2>
              <p>{copy.storyText}</p>
            </div>
            <div className="cp-stat cp-reveal">
              <strong>{copy.statNumber}</strong>
              <span>{copy.statLabel}</span>
              <small>{copy.statNote}</small>
            </div>
          </div>
        </section>

        <section className="container cp-values">
          <div className="cp-reveal">
            <h2>{copy.valuesTitle}</h2>
            <p className="cp-sub">{copy.valuesSub}</p>
          </div>
          <div className="cp-value-grid">
            {copy.values.map((value, index) => (
              <article
                className="cp-value cp-reveal"
                key={value.title}
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <span className="cp-value-num">{VALUE_NUMBERS[locale][index]}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cp-solutions">
          <div className="container">
            <div className="cp-reveal">
              <span className="eyebrow">{copy.solutionsEyebrow}</span>
              <h2>{copy.solutionsTitle}</h2>
              <p className="cp-sub">{copy.solutionsSub}</p>
            </div>
            <div className="cp-solution-grid">
              {solutions.map((solution, index) => (
                <article
                  className="cp-solution cp-reveal"
                  key={solution.title}
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
                  <h3>{solution.title}</h3>
                  <p>{solution.text}</p>
                  <LinkArrow href={solution.href}>{solution.cta}</LinkArrow>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cp-careers">
          <div className="container cp-careers-inner">
            <div className="cp-reveal">
              <span className="eyebrow">{copy.careersEyebrow}</span>
              <h2>{copy.careersTitle}</h2>
              <p>{copy.careersText}</p>
              <div className="cp-careers-links">
                <LinkArrow href={mailto(copy.careersSubject)}>{translate("nav.careers")}</LinkArrow>
                <LinkArrow href={mailto(copy.partnershipSubject)}>{copy.careersCta}</LinkArrow>
              </div>
            </div>
            <div className="cp-careers-media cp-reveal">
              <Photo name="business" alt={copy.careersAlt} />
            </div>
          </div>
        </section>

        <ContactSection />
      </main>
      <SiteFooter homeHref={homeHref} />
    </div>
  );
}