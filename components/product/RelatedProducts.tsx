import { Product } from "@/types/product";
import ProductGrid from "./ProductGrid";

interface RelatedProductsProps {
  products: Product[];
}

export default function RelatedProducts({ products }: RelatedProductsProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <section className="mt-5">
      <h2 className="mb-4">Related Products</h2>

      <ProductGrid products={products} />
    </section>
  );
}
