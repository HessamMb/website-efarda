import { pageAlternates } from "@/app/page-alternates";
import ProductsPage from "@/components/products-page";

export const metadata = {
  alternates: pageAlternates("fa", "/products/credit/"),
  title: "فناوری‌های اعتباری | ارتباط فردا",
};

export default function Page() {
  return <ProductsPage locale="fa" page="credit" />;
}
