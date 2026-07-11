"use client";

import Image from "next/image";

import { Product } from "@/types/product";
import { formatCurrency } from "@/utils/formatCurrency";
import { useCart } from "@/hooks/userCart";

interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const { cart, addToCart } = useCart();
  const cartItem = cart.find((item) => item.product.slug === product.slug);

  const quantity = cartItem?.quantity ?? 0;

  return (
    <div className="row g-5">
      <div className="col-lg-6 text-center">
        <Image
          src={product.image}
          alt={product.title}
          width={500}
          height={500}
          className="img-fluid rounded border p-3"
          priority
          style={{
            width: "100%",
            height: "auto",
          }}
        />
      </div>

      <div className="col-lg-6">
        <span className="badge bg-primary mb-3">{product.category}</span>

        <h1 className="fw-bold">{product.title}</h1>

        <p className="text-muted">{product.brand}</p>

        <h2 className="text-success my-3">{formatCurrency(product.price)}</h2>

        <p>{product.description}</p>

        <div className="mb-3">
          <strong>Rating:</strong> ⭐ {product.rating}
        </div>

        <div className="mb-3">
          <strong>Stock:</strong> {product.stock}
        </div>

        <hr />

        <h3>Specifications</h3>

        <ul>
          {product.specifications.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <button
          className="btn btn-primary btn-lg mt-4"
          onClick={() => addToCart(product)}
        >
          <i className="bi bi-cart-plus me-2"></i>

          {quantity > 0 ? `Added (${quantity})` : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
