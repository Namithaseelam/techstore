import Link from "next/link";

export default function CheckoutSuccessPage() {
  return (
    <section className="container py-5">
      <div className="text-center">
        <i className="bi bi-check-circle-fill text-success display-1"></i>

        <h1 className="mt-4">Order Confirmed</h1>

        <p className="lead">Thank you for your purchase.</p>

        <p className="text-muted">
          This is a demo application. No real payment has been processed.
        </p>

        <Link href="/products" className="btn btn-primary mt-3">
          Continue Shopping
        </Link>
      </div>
    </section>
  );
}
