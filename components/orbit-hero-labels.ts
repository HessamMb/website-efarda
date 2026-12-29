import { companyHref, type companies } from "@/data/companies";
import { products } from "@/data/products";
import type { Locale } from "@/i18n/provider";

type Destination = { company: (typeof companies)[number]["slug"] } | { product: string };

export const planetLabels: Record<string, [fa: string, en: string, destination: Destination]> = {
  parent: ["ارتباط فردا", "Ertebat Farda", { company: "ertebat-farda" }],
  cards: ["کارت بانکی", "Bank cards", { product: "bank-cards" }],
  atm: ["خودپرداز", "ATM", { product: "atm" }],
  pos: ["پایانه فروش", "POS", { product: "pos" }],
  gateway: ["درگاه پرداخت", "Payment gateway", { product: "ipg" }],
  paydar: ["پی‌دار", "Paydar", { product: "paydar" }],
  wealth: ["مدیریت ثروت", "Wealth management", { product: "wealth-management" }],
  neobank: ["نئوبانک", "Neobank", { product: "neobank" }],
  bahin: ["بهین فردا", "Behin Farda", { company: "behin-farda" }],
  irancard: ["ایران کارت", "Iran Card", { product: "iran-card" }],
  finotech: ["فینوتک", "Finotech", { company: "finnotech" }],
  peyda: ["فناوری همراه پیدا", "PayDa", { company: "pipa" }],
  hamrah: ["همراه کارت", "Hamrah Card", { product: "hamrah-card" }],
  bamdad: ["بامداد روشن", "Bamdad Roshan", { company: "bamdad-roshan" }],
  nedaye: ["ندای پرداخت هوشمند", "Nedaye Pardakht Hooshmand", { company: "nedaye-pardakht" }],
  block: ["بلوک", "Block", { product: "block" }],
  damavand: ["دماوند", "Damavand", { company: "damavand" }],
  sagal: ["سگال", "Segal", { company: "segal" }],
  lendo: ["لندو", "Lendo", { product: "lendo" }],
  infon: ["اینفونو", "Infono", { company: "infono" }],
  razi: ["بیمه رازی", "Razi Insurance", { company: "razi-insurance" }],
  timcheh: ["تیمچه", "Timcheh", { product: "timcheh" }],
  finnova: ["فینووا", "Finnova", { company: "finnova" }],
  fmart: ["اف‌مارت", "Fmart", { product: "fmart" }],
  uniti: ["یونیتی", "Uniti", { product: "uniti" }],
  bugdasht: ["باگدشت", "Bugdasht", { product: "baghdasht" }],
  vandar: ["وندار", "Vandar", { product: "vandar" }],
  otaghak: ["اتاقک", "Otaghak", { product: "otaghak" }],
  qesta: ["قسطا", "Ghesta", { product: "ghesta" }],
  novaran: ["نوآوران امین", "Noavaran Amin", { product: "noavaran-amin" }],
  chooket: ["چوگان", "Chogan", { product: "chogan" }],
  petcard: ["پت‌کارت", "Pet Card", { product: "pet-card" }],
};

export function planetHref(locale: Locale, id: string) {
  const target = planetLabels[id][2];
  if ("company" in target) return companyHref(locale, target.company);

  const product = products.find(({ slug }) => slug === target.product);
  if (!product) throw new Error(`Unknown orbit product: ${target.product}`);
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}${locale === "en" ? "/en" : ""}/products/${product.category}/${product.slug}/`;
}
