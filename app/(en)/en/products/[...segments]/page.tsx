import { pageAlternates } from "@/app/page-alternates";
import ProductsPage, { productCategories } from "@/components/products-page";
import { products } from "@/data/products";

const locale = "en";
type Props = { params: Promise<{ segments: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return [
    ...productCategories(locale).map(({ slug }) => ({ segments: [slug] })),
    ...products.map(({ category, slug }) => ({ segments: [category, slug] })),
  ];
}

export async function generateMetadata({ params }: Props) {
  const { segments } = await params;
  const [category, slug] = segments;
  const name = slug
    ? products.find((item) => item.slug === slug)?.[locale].name
    : productCategories(locale).find((item) => item.slug === category)?.name;
  return {
    title: name + " | Ertebat Farda",
    alternates: pageAlternates(locale, "/products/" + segments.join("/") + "/"),
  };
}

export default async function Page({ params }: Props) {
  return <ProductsPage locale={locale} segments={(await params).segments} />;
}
