import { Product } from "@/types/product";

export const sortProducts = (
  products: Product[],
  sortBy: string,
): Product[] => {
  const sorted = [...products];

  switch (sortBy) {
    case "priceLow":
      return sorted.sort((a, b) => a.price - b.price);

    case "priceHigh":
      return sorted.sort((a, b) => b.price - a.price);

    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);

    case "name":
      return sorted.sort((a, b) => a.title.localeCompare(b.title));

    default:
      return sorted;
  }
};
