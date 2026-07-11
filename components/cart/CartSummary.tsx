"use client";

import { useRouter } from "next/navigation";
import { formatCurrency } from "@/utils/formatCurrency";
import { useCart } from "@/hooks/userCart";

export default function CartSummary() {
  const router = useRouter();

  const { cartCount, cartTotal, clearCart } = useCart();

  function handleCheckout() {
    clearCart();

    router.push("/checkout/success");
  }

  return (
    <div className="card shadow-sm sticky-top">
      <div className="card-body">
        <h4 className="mb-4">Order Summary</h4>

        <div className="d-flex justify-content-between mb-3">
          <span>Total Items</span>

          <strong>{cartCount}</strong>
        </div>

        <div className="d-flex justify-content-between mb-4">
          <span>Total Price</span>

          <strong className="text-success">{formatCurrency(cartTotal)}</strong>
        </div>

        <button className="btn btn-success w-100 mb-2" onClick={handleCheckout}>
          Proceed To Payment
        </button>

        <button className="btn btn-outline-danger w-100" onClick={clearCart}>
          Clear Cart
        </button>
      </div>
    </div>
  );
}
