import Image from "next/image";
import { Product } from "@/types/product";
import { formatCurrency } from "@/utils/formatCurrency";

interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  return (
    <div className="row g-5">
      <div className="col-lg-6 text-center">
        <Image
          src={product.image}
          alt={product.title}
          width={500}
          height={500}
          className="img-fluid rounded border p-3"
          priority
        />
      </div>

      <div className="col-lg-6">
        <span className="badge bg-primary mb-3">{product.category}</span>

        <h1 className="fw-bold">{product.title}</h1>

        <p className="text-muted">{product.brand}</p>

        <h2 className="text-success my-3">{formatCurrency(product.price)}</h2>

        <p>{product.description}</p>

        <div className="mb-3">
          <strong>Rating:</strong> ⭐ {product.rating}
        </div>

        <div className="mb-3">
          <strong>Stock:</strong> {product.stock}
        </div>

        <hr />

        <h3>Specifications</h3>

        <ul>
          {product.specifications.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
