import { Product } from "@/types/product";

export const getFeaturedProducts = ( 
    products: Product[]
) => {
    return products.filter(
    (product) => product.featured
  );
}