import products from "../data/products.json";
import ProductCard from "../components/ProductCard";

export default function Products() {
  return (
    <div>
      <h2>Product Listing</h2>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}
