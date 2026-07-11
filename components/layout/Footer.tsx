import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-auto py-5">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h4>TechStore</h4>

            <p>Your trusted destination for premium electronics.</p>
          </div>

          <div className="col-md-3">
            <h5>Quick Links</h5>

            <ul className="list-unstyled">
              <li>
                <Link href="/" className="text-white">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/products" className="text-white">
                  Products
                </Link>
              </li>

              <li>
                <Link href="/about" className="text-white">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-md-3">
            <h5>Contact</h5>

            <p>Email:</p>

            <p>support@techstore.com</p>
          </div>
        </div>

        <hr />

        <div className="text-center">
          © 2026 TechStore. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
