interface ProductSortProps {
  value: string;
  onChange: (value: string) => void;
}

export default function ProductSort({ value, onChange }: ProductSortProps) {
  return (
    <select
      className="form-select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">Sort By</option>

      <option value="priceLow">Price: Low to High</option>

      <option value="priceHigh">Price: High to Low</option>

      <option value="rating">Rating</option>

      <option value="name">Name (A-Z)</option>
    </select>
  );
}
