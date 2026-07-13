"use client";

import { useMemo, useState } from "react";

import ProductGrid from "@/components/product/ProductGrid";
import SearchBar from "@/components/product/SearchBar";
import CategoryFilter from "@/components/product/CategoryFilter";

import { getAllProducts } from "@/utils/productService";
import { filterProducts } from "@/utils/filterProducts";
import { sortProducts } from "@/utils/sortProducts";
import { searchProducts } from "@/utils/searchProducts";
import ProductSort from "@/components/product/ProductsSort";

export default function ProductsPage() {
  const products = getAllProducts();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  const filteredProducts = useMemo(() => {
    let result = products;

    result = searchProducts(result, search);

    result = filterProducts(result, category);

    result = sortProducts(result, sort);

    return result;
  }, [products, search, category, sort]);

  return (
    <div className="container py-5">
      <h1 className="mb-4">All Products</h1>

      <div className="row g-3 mb-4">
        <div className="col-lg-4">
          <SearchBar value={search} onChange={setSearch} />
        </div>

        <div className="col-lg-4">
          <CategoryFilter value={category} onChange={setCategory} />
        </div>

        <div className="col-lg-4">
          <ProductSort value={sort} onChange={setSort} />
        </div>
      </div>

      <ProductGrid products={filteredProducts} />
    </div>
  );
}
