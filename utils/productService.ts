import products from "@/data/products.json";
import { Product } from "@/types/product";

const productList: Product[] = products as Product[];

export const getAllProducts = (): Product[] => {
  return productList;
};

export const getProductBySlug = (slug: string): Product | undefined => {
  return productList.find((product) => product.slug === slug);
};

export const getFeaturedProducts = (): Product[] => {
  return productList.filter((product) => product.featured);
};

export const getRelatedProducts = (
  category: string,
  currentSlug: string,
): Product[] => {
  return productList
    .filter(
      (product) =>
        product.category === category && product.slug !== currentSlug,
    )
    .slice(0, 4);
};
