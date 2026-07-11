import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container py-5 text-center">
      <h1 className="display-1">404</h1>

      <h2>Page Not Found</h2>

      <p>The page you requested doesn't exist.</p>

      <Link href="/" className="btn btn-primary">
        Go Home
      </Link>
    </section>
  );
}
