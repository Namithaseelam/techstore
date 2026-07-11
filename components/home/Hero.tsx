import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-light py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <h1 className="display-4 fw-bold">
              Latest Electronics at Best Prices
            </h1>

            <p className="lead my-4">
              Discover premium gadgets carefully selected for everyday life.
            </p>

            <Link href="/products" className="btn btn-primary btn-lg">
              Shop Now
            </Link>
          </div>

          <div className="col-lg-6 text-center">
            <Image
              src="https://picsum.photos/600/500"
              alt="TechStore Hero"
              width={600}
              height={500}
              className="img-fluid"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
