import { pageAlternates } from "@/app/page-alternates";
import ProductsPage from "@/components/products-page";

export const metadata = {
  alternates: pageAlternates("fa", "/products/credit/ghesta/"),
  title: "قسطا | ارتباط فردا",
};

export default function Page() {
  return <ProductsPage locale="fa" page="ghesta" />;
}
