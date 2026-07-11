import Link from "next/link";

export default function Logo() {
    return (
        <Link
            href="/"
            className="navbar-brand fw-bold fs-3 text-primary"
        >
            TechStore
        </Link>
    );
}