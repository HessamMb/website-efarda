import { pageAlternates } from "@/app/page-alternates";
import ProductsPage from "@/components/products-page";

export const metadata = {
  alternates: pageAlternates("en", "/products/credit/"),
  title: "Credit Technologies | Ertebat Farda",
};

export default function Page() {
  return <ProductsPage locale="en" page="credit" />;
}
