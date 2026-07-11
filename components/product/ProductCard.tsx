"use client";

import Image from "next/image";
import Link from "next/link";

import { Product } from "@/types/product";
import { formatCurrency } from "@/utils/formatCurrency";
import { useCart } from "@/hooks/userCart";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { cart, addToCart } = useCart();

  const cartItem = cart.find((item) => item.product.slug === product.slug);

  const quantity = cartItem?.quantity ?? 0;

  return (
    <div className="card h-100 shadow-sm">
      <Image
        src={product.image}
        alt={product.title}
        width={400}
        height={300}
        className="card-img-top"
        style={{
          width: "100%",
          height: "220px",
          objectFit: "contain",
        }}
      />

      <div className="card-body d-flex flex-column">
        <span className="badge bg-primary mb-2 align-self-start">
          {product.category}
        </span>

        <h5 className="card-title">{product.title}</h5>

        <p className="text-muted small flex-grow-1">
          {product.description.substring(0, 80)}...
        </p>

        <h4 className="text-primary mb-3">{formatCurrency(product.price)}</h4>

        <div className="d-grid gap-2 mt-auto">
          <Link
            href={`/products/${product.slug}`}
            className="btn btn-outline-primary"
          >
            View Details
          </Link>

          <button
            className="btn btn-primary"
            onClick={() => addToCart(product)}
          >
            <i className="bi bi-cart-plus me-2"></i>

            {quantity > 0 ? `Added (${quantity})` : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
