import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    totalPrice,
  } = useCart();

  return (
    <main style={{ padding: "20px" }}>
      <h1>My Cart</h1>

      {cart.length === 0 && (
        <>
          <p>🛒 Your cart is empty.</p>
          <Link to="/">Go to Products</Link>
        </>
      )}

      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            borderBottom: "1px solid #ddd",
            padding: "12px 0",
            display: "flex",
            gap: "15px",
            alignItems: "center",
          }}
        >
          <img
            src={item.images?.[0]}
            alt={item.title}
            style={{
              width: "80px",
              height: "80px",
              objectFit: "cover",
            }}
          />

          <div>
            <h3>{item.title}</h3>

            <p>Price: ₹ {item.price}</p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "10px",
              }}
            >
              <button onClick={() => decreaseQuantity(item.id)}>-</button>

              <span>{item.quantity}</span>

              <button onClick={() => increaseQuantity(item.id)}>+</button>
            </div>

            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        </div>
      ))}

      {cart.length > 0 && <h2>Total: ₹ {totalPrice}</h2>}
    </main>
  );
};

export default Cart;