import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container text-center py-5">
      <h1 className="display-1 fw-bold">404</h1>

      <h2>Page Not Found</h2>

      <p className="text-muted">The page you&apos;re looking for doesn&apos;t exist.</p>

      <Link href="/" className="btn btn-primary">
        Back to Home
      </Link>
    </div>
  );
}
