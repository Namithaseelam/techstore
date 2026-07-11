import { Product } from "@/types/product";

export const searchProducts = (
  products: Product[],
  keyword: string
) => {
  return products.filter((product) =>
    product.title
      .toLowerCase()
      .includes(keyword.toLowerCase())
  );
};