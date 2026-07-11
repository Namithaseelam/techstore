import ProductGrid from "@/components/product/ProductGrid";
import { getAllProducts } from "@/utils/productService";

export const metadata = {
  title: "Products | TechStore",
  description: "Browse premium electronic products.",
};

export default function ProductsPage() {
  const products = getAllProducts();

  return (
    <section className="container py-5">
      <h1 className="mb-4">Our Products</h1>

      <ProductGrid products={products} />
    </section>
  );
}
