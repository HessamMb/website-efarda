import { pageAlternates } from "@/app/page-alternates";
import ProductsPage from "@/components/products-page";

export const metadata = {
  alternates: pageAlternates("en", "/products/"),
  title: "Products and Services | Ertebat Farda",
};

export default function Page() {
  return <ProductsPage locale="en" page="products" />;
}
