"use client";

import { useEffect, useRef, useState } from "react";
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
    heroTitle: "گفت‌وگو، آغاز یک ارتباط بهتر است",
    heroText:
      "پرسشی دربارهٔ محصولات دارید یا به همکاری فکر می‌کنید؟ مسیر مناسب را انتخاب کنید و برای ما پیام بگذارید.",
    topicProductsTitle: "پرسش دربارهٔ محصولات",
    topicProductsText:
      "برای موضوعات عمومی، پیشنهادها، انتقادات و ارتباط با ارتباط فردا.",
    topicProductsCta: "راهنمای محصولات",
    topicPartnershipTitle: "پیشنهاد همکاری",
    topicPartnershipText:
      "برای آشنایی با همکاری‌ها و گفت‌وگو دربارهٔ فرصت‌های مشترک.",
    topicPartnershipCta: "گفت‌وگو دربارهٔ همکاری",
    topicCompanyTitle: "ارتباط با شرکت",
    topicCompanyText:
      "برای موضوعات عمومی، پیشنهادها، انتقادات و ارتباط با ارتباط فردا.",
    topicCompanyCta: "ارسال پیام",
    formTitle: "پیامتان را با ما در میان بگذارید",
    formText:
      "موضوع و راه ارتباطی خود را بنویسید تا گفت‌وگو را از جایی درست شروع کنیم.",
    fieldName: "نام و نام خانوادگی",
    fieldPhone: "شماره تماس",
    fieldEmail: "ایمیل",
    fieldSubject: "موضوع پیام",
    fieldSubjectPlaceholder: "انتخاب موضوع",
    fieldMessage: "متن پیام",
    fieldMessagePlaceholder: "برای ما بنویسید…",
    privacyLabel:
      "اطلاعات این فرم برای پاسخ‌گویی به پیام شما استفاده می‌شود.",
    submitButton: "ارسال پیام",
    submitRequired: "تکمیل این بخش الزامی است",
    infoTitle: "راه‌های ارتباط با ما",
    infoAddressLabel: "ارتباط مستقیم با شرکت",
    infoAddress: "ارتباط مستقیم با شرکت",
    infoPhoneLabel: "تلفن شرکت",
    infoPhone: "شماره تلفن شرکت درج شود",
    infoEmailLabel: "ایمیل",
    infoEmail: "info@efarda.ir",
    infoPostalLabel: "نشانی",
    infoPostal: "نشانی کامل شرکت درج شود",
    infoHoursLabel: "ساعت پاسخ‌گویی",
    infoHours: "روزها و ساعت‌های پاسخ‌گویی درج شود",
    infoNote: "اطلاعات تماس، سایت‌ها و سایر اطلاعات، حساسیت بالایی در پیام‌های ما دارند.",
    faqTitle: "شاید پاسخ شما همین‌جا باشد",
    faqText:
      "برای آشنایی با محصولات و مشاهدهٔ راهکارهای فناوری مالی، سری به راهنمای محصولات و مجلهٔ فردا بزنید.",
    faqProducts: "راهنمای آشنایی با محصولات",
    faqJournal: "خواندنی‌های مجلهٔ فردا",
  },
  en: {
    crumbAria: "Breadcrumb",
    heroLabel: "Contact us",
    heroTitle: "A better connection starts with a conversation",
    heroText:
      "Have a question about our products or a partnership in mind? Choose the right path and leave us a message.",
    topicProductsTitle: "Questions about products",
    topicProductsText:
      "For general topics, suggestions, feedback and reaching Ertebat Farda.",
    topicProductsCta: "Product guide",
    topicPartnershipTitle: "Partnership proposal",
    topicPartnershipText:
      "To learn about partnerships and discuss mutual opportunities.",
    topicPartnershipCta: "Discuss a partnership",
    topicCompanyTitle: "Contact the company",
    topicCompanyText:
      "For general topics, suggestions, feedback and reaching Ertebat Farda.",
    topicCompanyCta: "Send a message",
    formTitle: "Share your message with us",
    formText:
      "Tell us the subject and the best way to reach you so we can start the conversation in the right place.",
    fieldName: "Full name",
    fieldPhone: "Phone number",
    fieldEmail: "Email",
    fieldSubject: "Message subject",
    fieldSubjectPlaceholder: "Choose a subject",
    fieldMessage: "Message text",
    fieldMessagePlaceholder: "Write to us…",
    privacyLabel:
      "The information in this form is used only to reply to your message.",
    submitButton: "Send message",
    submitRequired: "This field is required",
    infoTitle: "Ways to reach us",
    infoAddressLabel: "Direct contact",
    infoAddress: "Direct contact with the company",
    infoPhoneLabel: "Company phone",
    infoPhone: "Company phone number to be listed",
    infoEmailLabel: "Email",
    infoEmail: "info@efarda.ir",
    infoPostalLabel: "Address",
    infoPostal: "Full company address to be listed",
    infoHoursLabel: "Response hours",
    infoHours: "Days and hours of response to be listed",
    infoNote: "Contact details, websites and other information are treated with care in our replies.",
    faqTitle: "Your answer may already be here",
    faqText:
      "To explore our products and financial technology solutions, visit the product guide and the Farda Journal.",
    faqProducts: "Getting started with our products",
    faqJournal: "Readings from Farda Journal",
  },
} as const;

const SUBJECT_OPTIONS = {
  fa: [
    { value: "", label: "انتخاب موضوع" },
    { value: "products", label: "پرسش دربارهٔ محصولات" },
    { value: "partnership", label: "پیشنهاد همکاری" },
    { value: "general", label: "موضوع عمومی" },
    { value: "support", label: "پشتیبانی" },
  ],
  en: [
    { value: "", label: "Choose a subject" },
    { value: "products", label: "Questions about products" },
    { value: "partnership", label: "Partnership proposal" },
    { value: "general", label: "General topic" },
    { value: "support", label: "Support" },
  ],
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
  const [privacy, setPrivacy] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Visual-only form; no backend submission in this build.
  };

  const topics = [
    {
      title: copy.topicProductsTitle,
      text: copy.topicProductsText,
      cta: copy.topicProductsCta,
      href: `${homeHref}#faq`,
    },
    {
      title: copy.topicPartnershipTitle,
      text: copy.topicPartnershipText,
      cta: copy.topicPartnershipCta,
      href: `${homeHref}#contact`,
    },
    {
      title: copy.topicCompanyTitle,
      text: copy.topicCompanyText,
      cta: copy.topicCompanyCta,
      href: "mailto:info@efarda.ir",
    },
  ];

  const infoRows = [
    { label: copy.infoAddressLabel, value: copy.infoAddress },
    { label: copy.infoPhoneLabel, value: copy.infoPhone },
    { label: copy.infoEmailLabel, value: copy.infoEmail },
    { label: copy.infoPostalLabel, value: copy.infoPostal },
    { label: copy.infoHoursLabel, value: copy.infoHours },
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

        <section className="ct-hero">
          <div className="container">
            <div className="ct-reveal">
              <span className="eyebrow">{copy.heroLabel}</span>
              <h1>{copy.heroTitle}</h1>
              <p>{copy.heroText}</p>
            </div>
          </div>
        </section>

        <section className="container ct-topics">
          <div className="ct-topic-grid">
            {topics.map((topic, index) => (
              <article
                className="ct-topic ct-reveal"
                key={topic.title}
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <h3>{topic.title}</h3>
                <p>{topic.text}</p>
                <LinkArrow href={topic.href}>{topic.cta}</LinkArrow>
              </article>
            ))}
          </div>
        </section>

        <section className="ct-form-section">
          <div className="container ct-form-inner">
            <div className="ct-form ct-reveal">
              <h2>{copy.formTitle}</h2>
              <p>{copy.formText}</p>
              <form onSubmit={handleSubmit} noValidate>
                <div className="ct-form-row">
                  <div className="ct-field">
                    <label htmlFor="ct-name">{copy.fieldName}</label>
                    <input
                      id="ct-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder={copy.fieldName}
                      required
                    />
                  </div>
                  <div className="ct-field">
                    <label htmlFor="ct-phone">{copy.fieldPhone}</label>
                    <input
                      id="ct-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder={copy.fieldPhone}
                      required
                    />
                  </div>
                </div>
                <div className="ct-form-row">
                  <div className="ct-field">
                    <label htmlFor="ct-email">{copy.fieldEmail}</label>
                    <input
                      id="ct-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="example@domain.com"
                      required
                    />
                  </div>
                  <div className="ct-field">
                    <label htmlFor="ct-subject">{copy.fieldSubject}</label>
                    <select
                      id="ct-subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                    >
                      {SUBJECT_OPTIONS[locale].map((opt) => (
                        <option key={opt.value} value={opt.value} disabled={opt.value === ""}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="ct-field ct-field-full">
                  <label htmlFor="ct-message">{copy.fieldMessage}</label>
                  <textarea
                    id="ct-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder={copy.fieldMessagePlaceholder}
                    required
                  />
                </div>
                <label className="ct-privacy">
                  <input
                    type="checkbox"
                    checked={privacy}
                    onChange={(e) => setPrivacy(e.target.checked)}
                  />
                  <span>{copy.privacyLabel}</span>
                </label>
                <button type="submit" className="button" disabled={!privacy}>
                  {copy.submitButton}
                </button>
              </form>
            </div>
            <aside className="ct-info ct-reveal">
              <h2>{copy.infoTitle}</h2>
              <ul>
                {infoRows.map((row) => (
                  <li key={row.label}>
                    <strong>{row.label}</strong>
                    <span>{row.value}</span>
                  </li>
                ))}
              </ul>
              <small>{copy.infoNote}</small>
            </aside>
          </div>
        </section>

        <section className="ct-faq">
          <div className="container ct-faq-inner">
            <div className="ct-reveal">
              <h2>{copy.faqTitle}</h2>
              <p>{copy.faqText}</p>
              <div className="ct-faq-links">
                <LinkArrow href={`${homeHref}#faq`}>{copy.faqProducts}</LinkArrow>
                <LinkArrow href={`${homeHref}#journal`}>{copy.faqJournal}</LinkArrow>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter homeHref={homeHref} />
    </div>
  );
}
