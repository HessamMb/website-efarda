"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import {
  ArrowUp,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  ChevronDown,
  CircleHelp,
  CreditCard,
  Handshake,
  Headphones,
  Menu,
  Network,
  Search,
  Smartphone,
  X,
  type LucideIcon,
} from "lucide-react";
import { LinkArrow } from "@/components/home-ui";
import { products } from "@/data/products";
import { companies, companyHref } from "@/data/companies";

const assetPath = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export function aboutHref(locale: "fa" | "en") {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${locale === "en" ? "/en" : ""}/about/`;
}

export function contactHref(locale: "fa" | "en") {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${locale === "en" ? "/en" : ""}/contact/`;
}

export function QuickLinks({
  footer = false,
  homeHref = "",
}: {
  footer?: boolean;
  homeHref?: string;
}) {
  const { t: translate } = useTranslation();
  const quick: [LucideIcon, string, string, string][] = [
    [
      Smartphone,
      translate("brand.hamrah"),
      translate("shortcuts.hamrah.description"),
      "#hamrah",
    ],
    [
      CreditCard,
      translate("brand.iran"),
      translate("shortcuts.iran.description"),
      "#iran",
    ],
    [
      Network,
      translate("shortcuts.solutions.title"),
      translate("shortcuts.solutions.description"),
      "#solutions",
    ],
    [
      CircleHelp,
      translate("nav.productGuide"),
      translate("shortcuts.guide.description"),
      "#faq",
    ],
  ];
  const footerQuick: [LucideIcon, string, string, string][] = [
    quick[0],
    quick[1],
    [
      Handshake,
      translate("nav.partnership"),
      translate("shortcuts.partnership.description"),
      "#contact",
    ],
    [
      BookOpen,
      translate("nav.journal"),
      translate("shortcuts.journal.description"),
      "#journal",
    ],
    [
      Building2,
      translate("nav.about"),
      translate("shortcuts.about.description"),
      "#about",
    ],
    quick[2],
    quick[3],
    [
      BriefcaseBusiness,
      translate("nav.careers"),
      translate("shortcuts.careers.description"),
      "#contact",
    ],
  ];
  return (
    <div className={footer ? "footer-shortcuts" : "quick-grid"}>
      {(footer ? footerQuick : quick).map(([Icon, title, text, href]) => (
        <a href={`${homeHref}${href}`} key={title}>
          <Icon size={28} strokeWidth={1.4} />
          <div>
            <strong>{title}</strong>
            <small>{text}</small>
          </div>
        </a>
      ))}
    </div>
  );
}
function hoverNavigation() {
  return window.matchMedia("(min-width: 600px) and (hover: hover)").matches;
}

const productAreas = ["payments", "digital", "credit", "solutions"] as const;

export function ProductAreas({ menuPath }: { menuPath?: string }) {
  const { t: translate, i18n } = useTranslation();
  const locale = i18n.language === "en" ? "en" : "fa";
  const base = assetPath(locale === "en" ? "/en/products/" : "/products/");
  const id = useId();
  const [expanded, setExpanded] = useState<string | null>(null);
  const switchTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(switchTimer.current), []);

  function hoverArea(area: string | null) {
    clearTimeout(switchTimer.current);
    if (!expanded) {
      setExpanded(area);
    } else if (expanded !== area) {
      // Allow diagonal pointer travel from the category to its product list.
      switchTimer.current = setTimeout(() => setExpanded(area), 160);
    }
  }

  return (
    <>
      {productAreas.map((area) => {
        const label = translate(area === "solutions" ? "home.intro.assets" : `home.intro.${area}`);
        const href = base + area + "/";
        if (menuPath === undefined) return <li key={area}><a href={href}>{label}</a></li>;

        const open = expanded === area;
        const listId = id + area;
        return (
          <li
            key={area}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse" && hoverNavigation()) hoverArea(area);
            }}
          >
            <div className="product-area-row">
              <a href={href} aria-current={menuPath === `/products/${area}/` ? "page" : undefined}>{label}</a>
              <button
                type="button"
                aria-label={locale === "fa" ? "محصولات " + label : "Products in " + label}
                aria-controls={listId}
                aria-expanded={open}
                onClick={(event) => {
                  if (!event.detail || !hoverNavigation()) setExpanded(open ? null : area);
                }}
              >
                <ChevronDown size={16} aria-hidden="true" />
              </button>
            </div>
            <ul id={listId} hidden={!open} className="product-area-items">
              {products.filter((item) => item.category === area).map((item) => (
                <li key={item.slug}>
                  <a href={href + item.slug + "/"} aria-current={menuPath === `/products/${area}/${item.slug}/` ? "page" : undefined}>
                    {item[locale].name}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
      {menuPath !== undefined && (
        <li className="company-menu-overview" onPointerEnter={() => hoverArea(null)}>
          <a href={base} aria-current={menuPath === "/products/" ? "page" : undefined}>{translate("products.all")}</a>
        </li>
      )}
    </>
  );
}

export function SiteHeader({
  languagePath = "",
  homeHref = "",
  newsPage = false,
  companyGroup = false,
  companySlug,
  aboutPage = false,
  contactPage = false,
}: {
  homeHref?: string;
  languagePath?: string;
  newsPage?: boolean;
  companyGroup?: boolean;
  companySlug?: string;
  aboutPage?: boolean;
  contactPage?: boolean;
}) {
  const { t: translate, i18n } = useTranslation();
  const locale = i18n.language === "en" ? "en" : "fa";
  const companiesMenuId = useId();
  const productsMenuId = useId();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 0);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  const [hash, setHash] = useState("");
  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const homeSection = homeHref ? null : hash === "#products" || hash === "#solutions" ? hash : "#top";
  const [menu, setMenu] = useState(false);
  const [openMenu, setOpenMenu] = useState<"companies" | "products" | null>(null);
  const companiesOpen = openMenu === "companies";
  const productsOpen = openMenu === "products";
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(closeTimer.current), []);
  return (
    <>
      <header className="site-header" data-scrolled={scrolled}>
        <div className="container header-main">
          <a href={homeHref || "#top"} aria-label={translate("a11y.home")}>
            <Image
              src={assetPath("/images/header/logo.png")}
              alt={translate("brand.name")}
              width={200}
              height={53}
              className="logo"
              preload
            />
          </a>
          <div className="header-actions">
            <form action={`${homeHref}#products`} role="search">
              <input
                aria-label={translate("search.placeholder")}
                placeholder={translate("search.placeholder")}
              />
              <button aria-label={translate("a11y.search")}>
                <Search size={19} />
              </button>
            </form>
            {/* <LinkArrow href={`${homeHref}#products`} className="button">
              {translate("nav.ourProducts")}
            </LinkArrow> */}
          </div>
          <button
            className="mobile-toggle"
            aria-label={
              menu ? translate("a11y.closeMenu") : translate("a11y.openMenu")
            }
            aria-expanded={menu}
            onClick={() => {
              setMenu(!menu);
              setOpenMenu(null);
            }}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        <nav
          aria-label={translate("a11y.mainNavigation")}
          className={`container navigation ${menu ? "is-open" : ""}`}
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("a")) {
              setMenu(false);
              setOpenMenu(null);
            }
          }}
        >
          <a href={homeHref || "#top"} aria-current={homeSection === "#top" ? "page" : undefined}>{translate("nav.home")}</a>
          <a href={aboutHref(locale)} aria-current={aboutPage ? "page" : undefined}>
            {translate("nav.aboutUs")}
          </a>
          <div
            className="company-menu"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && companiesOpen) {
                setOpenMenu(null);
                event.currentTarget.querySelector("button")?.focus();
              }
            }}
          >
            <button
              type="button"
              className="company-menu-trigger"
              data-active={companyGroup || companiesOpen}
              aria-expanded={companiesOpen}
              aria-controls={companiesMenuId}
              onClick={() => setOpenMenu(companiesOpen ? null : "companies")}
            >
              {translate("nav.companyGroup")}
              <ChevronDown size={13} aria-hidden="true" />
            </button>
            <ul className="company-menu-list" id={companiesMenuId} hidden={!companiesOpen}>
              {companies.map((company) => (
                <li key={company.slug}>
                  <a
                    href={companyHref(locale, company.slug)}
                    aria-current={companySlug === company.slug ? "page" : undefined}
                  >
                    {company.name[locale]}
                  </a>
                </li>
              ))}
              <li className="company-menu-overview">
                <a href={companyHref(locale)} aria-current={companyGroup && !companySlug ? "page" : undefined}>
                  {translate("nav.allCompanies")}
                </a>
              </li>
            </ul>
          </div>
          <div
            className="company-menu products-menu"
            onPointerEnter={(event) => {
              clearTimeout(closeTimer.current);
              if (event.pointerType === "mouse" && hoverNavigation()) setOpenMenu("products");
            }}
            onPointerLeave={(event) => {
              if (event.pointerType !== "mouse" || !hoverNavigation()) return;
              closeTimer.current = setTimeout(() => {
                setOpenMenu((current) => current === "products" ? null : current);
              }, 180);
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") setOpenMenu(null);
            }}
          >
            <button
              type="button"
              className="company-menu-trigger"
              data-active={productsOpen || languagePath.startsWith("/products/") || homeSection === "#products" || homeSection === "#solutions"}
              aria-expanded={productsOpen}
              aria-controls={productsMenuId}
              onClick={(event) => {
                if (!event.detail || !hoverNavigation()) setOpenMenu(productsOpen ? null : "products");
              }}
            >
              {translate("nav.productsAndSolutions")}
              <ChevronDown size={13} aria-hidden="true" />
            </button>
            <ul
              className="company-menu-list products-menu-list"
              id={productsMenuId}
              hidden={!productsOpen}
              onMouseDown={(event) => event.preventDefault()}
            >
              {productsOpen && <ProductAreas menuPath={languagePath} />}
            </ul>
          </div>
          {/* <a href={`${homeHref}#contact`}>{translate("nav.partnership")}</a> */}
          <a href={assetPath(locale === "en" ? "/en/news/" : "/news/")} aria-current={newsPage ? "page" : undefined}>
            {translate("nav.news")}
          </a>
          <a href={contactHref(locale)} aria-current={contactPage ? "page" : undefined}>
            {translate("nav.contactUs")}
          </a>
        </nav>
      </header>
    </>
  );
}

export function ContactSection() {
  const { t: translate } = useTranslation();
  return (
    <section id="contact" className="contact">
      <div className="container">
        <Headphones size={44} strokeWidth={1} />
        <div>
          <h2>{translate("contact.title")}</h2>
          <p>{translate("contact.description")}</p>
        </div>
        <LinkArrow href="mailto:info@efarda.ir" className="button outline">
          {translate("nav.getInTouch")}
        </LinkArrow>
      </div>
    </section>
  );
}

export function SiteFooter({ homeHref = "" }: { homeHref?: string }) {
  const { t: translate } = useTranslation();
  return (
    <footer id="footer">
      <div className="container">
        <QuickLinks footer homeHref={homeHref} />
        <div className="footer-main">
          <div className="footer-brand">
            <a href={homeHref || "#top"}>
              <Image
                src={assetPath("/images/header/logo.png")}
                alt={translate("brand.name")}
                width={208}
                height={57}
                loading="eager"
              />
            </a>
            <p>{translate("footer.description")}</p>
            <small>{translate("brand.tagline")}</small>
          </div>
          {[
            [
              translate("footer.about"),
              translate("footer.aboutUs"),
              translate("shortcuts.about.description"),
              translate("about.eyebrow"),
              translate("nav.journal"),
            ],
            [
              translate("footer.products"),
              translate("brand.hamrah"),
              translate("brand.iran"),
              translate("footer.fintech"),
              translate("footer.guide"),
            ],
            [
              translate("footer.contact"),
              translate("nav.contact"),
              translate("footer.partnership"),
              translate("nav.careers"),
              translate("footer.faq"),
            ],
          ].map((group, i) => (
            <div className="footer-column" key={group[0]}>
              <h4>{group[0]}</h4>
              {group.slice(1).map((t, j) => (
                <a
                  key={t}
                  href={
                    homeHref + (i === 0
                      ? j === 3
                        ? "#journal"
                        : "#about"
                      : i === 1
                        ? "#products"
                        : j === 3
                          ? "#faq"
                          : "#contact")
                  }
                >
                  {t}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <small>{translate("footer.copyright")}</small>
          <div>
            <a href="#top" aria-label={translate("a11y.backToTop")}>
              <ArrowUp size={18} />
            </a>
            <span>{translate("footer.privacy")}</span>
            <span>{translate("footer.terms")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
