"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="container py-5 text-center">
      <h1>Something went wrong.</h1>

      <button className="btn btn-primary mt-3" onClick={reset}>
        Try Again
      </button>
    </div>
  );
}
