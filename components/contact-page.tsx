"use client";

import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { LocaleProvider, type Locale } from "@/i18n/provider";
import { LinkArrow } from "@/components/home-ui";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import "./contact-page.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const contactTitles = {
  fa: "تماس با ما",
  en: "Contact us",
};

const COPY = {
  fa: {
    crumbAria: "مسیر صفحه",
    heroLabel: "تماس با ما",
    heroTitle: <>گفت‌وگو، آغاز یک<br />ارتباط بهتر است</>,
    intro: "از همین‌جا شروع کنیم",
    heroText: "پرسشی درباره محصولات دارید یا به همکاری فکر می‌کنید؟ از طریق تلفن یا ایمیل با ما در ارتباط باشید.",
    offices: "دفاتر ارتباط فردا",
    headquarters: "دفتر مرکزی",
    tehran: "دفتر تهران",
    support: "پشتیبانی و مرکز تماس",
    center: "مرکز تماس",
    address: "نشانی",
    mainAddress: "منطقه بین‌المللی نوآوری ایران (پارک فناوری پردیس)، خیابان نوآوری نهم، ساختمان ارتباط فردا",
    tehranAddress: "تهران، میدان ونک، گاندی جنوبی، نبش دوازدهم، پلاک ۲، مجتمع نوآوری کمان",
    phone: "تلفن",
    fax: "نمابر",
    fieldEmail: "ایمیل",
    warning: "لطفاً رمز، اطلاعات کارت و سایر اطلاعات حساس بانکی را در پیام وارد نکنید.",
    infoTitle: "راه‌های ارتباط با ما",
    infoIntro: "ارتباط مستقیم با شرکت",
    infoPhoneLabel: "تلفن ساختمان مرکزی",
    faqTitle: "شاید پاسخ شما همین‌جا باشد",
    faqText:
      "برای آشنایی با محصولات و مفاهیم فناوری مالی، سری به راهنمای محصولات و مجله فردا بزنید.",
    faqProducts: "راهنمای آشنایی با محصولات",
    faqJournal: "خواندنی‌های مجله فردا",
  },
  en: {
    crumbAria: "Breadcrumb",
    heroLabel: "Contact us",
    heroTitle: "A better connection starts with a conversation",
    heroText:
      "Have a question about our products or a partnership in mind? Reach us by phone or email.",
    offices: "Ertebat Farda offices",
    intro: "Start here",
    headquarters: "Head office",
    tehran: "Tehran office",
    support: "Support and call center",
    center: "Call center",
    address: "Address",
    mainAddress: "Ertebat Farda Building, 9th Innovation Street, Iran International Innovation District (Pardis Technology Park)",
    tehranAddress: "Kaman Innovation Complex, No. 2, corner of 12th Street, South Gandhi Street, Vanak Square, Tehran",
    phone: "Phone",
    fax: "Fax",
    fieldEmail: "Email",
    warning: "Please leave passwords, card details and other sensitive banking information out of your message.",
    infoTitle: "Ways to reach us",
    infoIntro: "Direct contact with the company",
    infoPhoneLabel: "Head office phone",
    faqTitle: "Your answer may already be here",
    faqText:
      "To explore our products and financial technology concepts, visit the product guide and the Farda Journal.",
    faqProducts: "Getting started with our products",
    faqJournal: "Readings from Farda Journal",
  },
} as const;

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
    const items = Array.from(root.querySelectorAll<HTMLElement>(".ct-reveal"));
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

  const digits = (value: string) =>
    locale === "fa" ? value.replace(/\d/g, (n) => "۰۱۲۳۴۵۶۷۸۹"[Number(n)]) : value;
  const phoneLink = (number: string) => (
    <a key={number} href={`tel:${number.replaceAll("-", "")}`}>
      <bdi dir="ltr">{digits(number)}</bdi>
    </a>
  );
  const mainPhones = ["021-9686-4000", "021-4271-9000"].map(phoneLink);
  const offices = [
    {
      title: copy.headquarters,
      rows: [[copy.address, copy.mainAddress], [copy.phone, mainPhones]],
    },
    {
      title: copy.tehran,
      rows: [
        [copy.address, copy.tehranAddress],
        [copy.phone, phoneLink("02174719666")],
        [copy.fax, digits("02196864001")],
      ],
    },
    {
      title: copy.support,
      rows: [[copy.center, phoneLink("02127663500")]],
    },
  ] as const;
  const infoRows = [
    { icon: "phone", label: copy.infoPhoneLabel, value: mainPhones },
    { icon: "mail", label: copy.fieldEmail, value: <a href="mailto:info@efarda.ir">info@efarda.ir</a> },
    { icon: "pin", label: copy.address, value: copy.mainAddress },
  ];

  return (
    <div className="contact-page" ref={rootRef}>
      <SiteHeader homeHref={homeHref} contactPage />
      <main>
        <nav id="top" className="container ct-crumbs" aria-label={copy.crumbAria}>
          <a href={homeHref}>{translate("nav.home")}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{contactTitles[locale]}</span>
        </nav>

        <section className="container ct-hero ct-reveal">
          <div>
            <span className="eyebrow">{copy.heroLabel}</span>
            <h1>{copy.heroTitle}</h1>
          </div>
          <div>
            <h2>{copy.intro}</h2>
            <p>{copy.heroText}</p>
          </div>
        </section>

        <section className="container ct-offices">
          <h2>{copy.offices}</h2>
          <div className="ct-office-grid">
            {offices.map(({ title, rows }) => (
              <article className="ct-office ct-reveal" key={title}>
                <h3>{title}</h3>
                <dl>
                  {rows.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section className="ct-channels">
          <div className="container">
            <div className="ct-info ct-reveal">
              <h2>{copy.infoTitle}</h2>
              <p>{copy.infoIntro}</p>
              <ul>
                {infoRows.map((row) => (
                  <li key={row.label}>
                    <span className="ct-icon" aria-hidden="true"
                      style={{ backgroundImage: `url(${basePath}/icons/contact/${row.icon}.svg)` }}
                    />
                    <div>
                      <strong>{row.label}</strong>
                      <div>{row.value}</div>
                    </div>
                  </li>
                ))}
              </ul>
            <p>{copy.warning}</p>
            </div>
          </div>
        </section>

        <section className="ct-faq">
          <div className="container ct-faq-inner ct-reveal">
            <div>
              <h2>{copy.faqTitle}</h2>
              <p>{copy.faqText}</p>
            </div>
            <div className="ct-faq-links">
              <LinkArrow href={`${homeHref}#faq`}>{copy.faqProducts}</LinkArrow>
              <LinkArrow href={`${homeHref}#journal`}>{copy.faqJournal}</LinkArrow>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter homeHref={homeHref} />
    </div>
  );
}
