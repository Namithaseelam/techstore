import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import ProductDetails from "@/components/product/ProductDetails";
import RelatedProducts from "@/components/product/RelatedProducts";

import {
  getAllProducts,
  getProductBySlug,
  getRelatedProducts,
} from "@/utils/productService";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return getAllProducts().map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: `${product.title} | TechStore`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;

  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.category, product.slug);

  return (
    <section className="container py-5">
      <Link href="/products" className="btn btn-outline-secondary mb-4">
        <i className="bi bi-arrow-left me-2"></i>
        Back to Products
      </Link>

      <ProductDetails product={product} />

      <RelatedProducts products={relatedProducts} />
    </section>
  );
}
