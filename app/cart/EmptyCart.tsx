import Link from "next/link";

export default function EmptyCart() {
  return (
    <div className="text-center py-5">
      <i className="bi bi-cart-x display-1 text-secondary"></i>

      <h2 className="mt-4">Your Cart is Empty</h2>

      <p className="text-muted">
        Looks like you haven't added any products yet.
      </p>

      <Link href="/products" className="btn btn-primary mt-3">
        Continue Shopping
      </Link>
    </div>
  );
}
