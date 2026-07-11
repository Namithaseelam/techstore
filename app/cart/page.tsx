"use client";

import CartItem from "@/components/cart/CartItem";
import CartSummary from "@/components/cart/CartSummary";
import { useCart } from "@/hooks/userCart";
import EmptyCart from "./EmptyCart";

export default function CartPage() {
  const { cart } = useCart();

  if (cart.length === 0) {
    return (
      <section className="container py-5">
        <EmptyCart />
      </section>
    );
  }

  return (
    <section className="container py-5">
      <h1 className="mb-4">Shopping Cart</h1>

      <div className="row">
        <div className="col-lg-8">
          {cart.map((item) => (
            <CartItem key={item.product.slug} item={item} />
          ))}
        </div>

        <div className="col-lg-4">
          <CartSummary />
        </div>
      </div>
    </section>
  );
}
