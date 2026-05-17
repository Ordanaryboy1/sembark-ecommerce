import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Footer = () => {
  const { totalItems, totalPrice } = useCart();

  return (
    <footer
      style={{
        padding: "14px 20px",
        borderTop: "1px solid #ddd",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "10px",
      }}
    >
      <Link to="/cart">Cart</Link>

      <span>Items: {totalItems}</span>

      <span>Total: ₹ {totalPrice}</span>
    </footer>
  );
};

export default Footer;