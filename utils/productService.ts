import products from "@/data/products.json";
import { Product } from "@/types/product";

export const getAllProducts = (): Product[] => {
  return products as Product[];
};

export const getProductById = (id: number): Product | undefined => {
  return getAllProducts().find((product) => product.id === id);
};

export const getProductBySlug = (slug: string): Product | undefined => {
  return getAllProducts().find((product) => product.slug === slug);
};