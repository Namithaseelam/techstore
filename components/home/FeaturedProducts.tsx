import ProductGrid from "@/components/product/ProductGrid";
import { getFeaturedProducts } from "@/utils/getFeaturedProducts";
import { getAllProducts } from "@/utils/productService";

export default function FeaturedProducts() {
  const featuredProducts = getFeaturedProducts(getAllProducts());

  return (
    <section className="py-5">
      <div className="container">
        <h2 className="text-center mb-5">Featured Products</h2>

        <ProductGrid products={featuredProducts} />
      </div>
    </section>
  );
}
