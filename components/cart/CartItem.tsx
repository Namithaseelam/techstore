"use client";

import Image from "next/image";

import { CartItem as CartItemType } from "@/types/cart";
import { formatCurrency } from "@/utils/formatCurrency";
import { useCart } from "@/hooks/userCart";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();

  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body">
        <div className="row align-items-center">
          <div className="col-md-2 text-center">
            <Image
              src={item.product.image}
              alt={item.product.title}
              width={120}
              height={120}
              style={{
                width: "100px",
                height: "100px",
                objectFit: "contain",
              }}
            />
          </div>

          <div className="col-md-4">
            <h5 className="mb-1">{item.product.title}</h5>

            <p className="text-muted mb-1">{item.product.brand}</p>

            <span className="badge bg-primary">{item.product.category}</span>
          </div>

          <div className="col-md-2 text-center">
            <strong>{formatCurrency(item.product.price)}</strong>
          </div>

          <div className="col-md-2">
            <div className="d-flex justify-content-center align-items-center">
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={() => decreaseQuantity(item.product.slug)}
              >
                -
              </button>

              <span className="mx-3 fw-bold">{item.quantity}</span>

              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={() => increaseQuantity(item.product.slug)}
              >
                +
              </button>
            </div>
          </div>

          <div className="col-md-1 text-center">
            <strong>
              {formatCurrency(item.product.price * item.quantity)}
            </strong>
          </div>

          <div className="col-md-1 text-end">
            <button
              className="btn btn-outline-danger"
              onClick={() => removeFromCart(item.product.slug)}
            >
              <i className="bi bi-trash"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
