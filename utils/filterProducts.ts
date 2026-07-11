import { Product } from "@/types/product";

export const filterProducts = (
  products: Product[],
  category: string
) => {
  if (category === "All") {
    return products;
  }

  return products.filter(
    (product) => product.category === category
  );
};