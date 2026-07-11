"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import Logo from "../common/Logo";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/hooks/userCart";

export default function Navbar() {
  const pathname = usePathname();

  const { user, logout } = useAuth();

  const { cartCount } = useCart();

  const isActive = (href: string) =>
    pathname === href ? "nav-link active fw-semibold text-primary" : "nav-link";

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        <Logo />

        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <Link href="/" className={isActive("/")}>
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link href="/products" className={isActive("/products")}>
                Products
              </Link>
            </li>

            <li className="nav-item">
              <Link href="/about" className={isActive("/about")}>
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link href="/contact" className={isActive("/contact")}>
                Contact
              </Link>
            </li>

            <li className="nav-item me-lg-3">
              <Link href="/cart" className="nav-link position-relative">
                <i className="bi bi-cart3 fs-5"></i>

                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cartCount}
                </span>
              </Link>
            </li>

            {user ? (
              <>
                <li className="nav-item me-3">
                  <span className="navbar-text">
                    Hello, <strong>{user.name}</strong>
                  </span>
                </li>

                <li className="nav-item">
                  <button className="btn btn-outline-danger" onClick={logout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <Link href="/login" className="btn btn-primary">
                  Login
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
