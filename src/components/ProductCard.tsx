import { Link } from "react-router-dom";
import { Product } from "../types/product";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "12px",
        borderRadius: "8px",
      }}
    >
      <img
        src={product.images?.[0]}
        alt={product.title}
        style={{
          width: "100%",
          height: "200px",
          objectFit: "cover",
          borderRadius: "6px",
        }}
      />

      <h3>{product.title}</h3>

      <p>₹ {product.price}</p>

      <Link to={`/product/${product.id}/details`}>View Details</Link>
    </div>
  );
};

export default ProductCard;