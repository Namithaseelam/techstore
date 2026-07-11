import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light mt-auto pt-5 pb-3">
      <div className="container">
        <div className="row gy-4">
          {/* Company */}

          <div className="col-lg-4">
            <h4 className="fw-bold mb-3">TechStore</h4>

            <p className="text-secondary">
              TechStore is your one-stop destination for premium electronics,
              laptops, smartphones and accessories. We are committed to
              delivering genuine products with outstanding customer service.
            </p>

            <div className="mt-3">
              <i className="bi bi-facebook fs-4 me-3"></i>

              <i className="bi bi-instagram fs-4 me-3"></i>

              <i className="bi bi-linkedin fs-4 me-3"></i>

              <i className="bi bi-twitter-x fs-4"></i>
            </div>
          </div>

          {/* Quick Links */}

          <div className="col-lg-2">
            <h5 className="mb-3">Quick Links</h5>

            <ul className="list-unstyled">
              <li className="mb-2">
                <Link href="/" className="text-decoration-none text-secondary">
                  Home
                </Link>
              </li>

              <li className="mb-2">
                <Link
                  href="/products"
                  className="text-decoration-none text-secondary"
                >
                  Products
                </Link>
              </li>

              <li className="mb-2">
                <Link
                  href="/about"
                  className="text-decoration-none text-secondary"
                >
                  About Us
                </Link>
              </li>

              <li className="mb-2">
                <Link
                  href="/contact"
                  className="text-decoration-none text-secondary"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}

          <div className="col-lg-3">
            <h5 className="mb-3">Customer Support</h5>

            <p className="text-secondary mb-2">
              <i className="bi bi-envelope me-2"></i>
              support@techstore.com
            </p>

            <p className="text-secondary mb-2">
              <i className="bi bi-telephone me-2"></i>
              +91 98765 43210
            </p>

            <p className="text-secondary">
              <i className="bi bi-clock me-2"></i>
              Mon - Sat (9 AM - 7 PM)
            </p>
          </div>

          {/* Address */}

          <div className="col-lg-3">
            <h5 className="mb-3">Office</h5>

            <p className="text-secondary">
              <i className="bi bi-geo-alt me-2"></i>
              HITEC City,
              <br />
              Hyderabad,
              <br />
              Telangana,
              <br />
              India.
            </p>
          </div>
        </div>

        <hr className="border-secondary my-4" />

        <div className="row">
          <div className="col-md-6">
            <small className="text-secondary">
              © {currentYear} TechStore. All Rights Reserved.
            </small>
          </div>

          <div className="col-md-6 text-md-end">
            <small className="text-secondary">
              Built using Next.js, TypeScript & Bootstrap
            </small>
          </div>
        </div>
      </div>
    </footer>
  );
}
