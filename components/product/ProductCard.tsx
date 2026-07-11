import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";
import { formatCurrency } from "@/utils/formatCurrency";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="card h-100 shadow-sm">
      <Image
        src={product.image}
        alt={product.title}
        width={400}
        height={300}
        className="card-img-top"
      />

      <div className="card-body d-flex flex-column">
        <span className="badge bg-primary mb-2">{product.category}</span>

        <h5>{product.title}</h5>

        <p className="text-muted small flex-grow-1">
          {product.description.substring(0, 80)}...
        </p>

        <h4 className="text-primary">{formatCurrency(product.price)}</h4>

        <Link
          href={`/products/${product.slug}`}
          className="btn btn-outline-primary mt-3"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
