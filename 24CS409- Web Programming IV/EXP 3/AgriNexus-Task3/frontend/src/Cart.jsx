import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function getSavedCart() {
  try {
    return JSON.parse(localStorage.getItem("agrinexusCart") || "[]");
  } catch {
    return [];
  }
}

function Cart() {
  const navigate = useNavigate();
  const [cart, setCart] = useState(getSavedCart);

  useEffect(() => {
    localStorage.setItem("agrinexusCart", JSON.stringify(cart));
  }, [cart]);

  const getPrice = (price) =>
    Number(String(price).replace("₹", "").replace("/kg", ""));

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalAmount = cart.reduce(
    (sum, item) => sum + getPrice(item.price) * item.quantity,
    0
  );

  const increaseQuantity = (id) => {
    setCart((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  return (
    <main className="cart-page">
      <header className="cart-navbar">
        <h2><span>AGRI</span>NEXUS</h2>
        <button onClick={() => navigate("/home")}>
          Continue Shopping
        </button>
      </header>

      <div className="cart-container">
        <h1>My Shopping Cart</h1>
        <p className="cart-subtitle">
          Review your fresh farm products before checkout.
        </p>

        {cart.length === 0 ? (
          <div className="empty-cart-page">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your cart is empty!</h2>
            <p>Add some fresh products from our marketplace.</p>
            <button onClick={() => navigate("/home")}>
              Shop Now
            </button>
          </div>
        ) : (
          <div className="cart-layout">
            <section className="cart-products">
              {cart.map((item) => (
                <article className="cart-product" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-product-info">
                    <h3>{item.name}</h3>
                    <p>{item.price}</p>

                    <div className="cart-quantity">
                      <button onClick={() => decreaseQuantity(item.id)}>
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQuantity(item.id)}>
                        +
                      </button>
                    </div>
                  </div>

                  <div className="cart-product-actions">
                    <strong>
                      ₹{(getPrice(item.price) * item.quantity).toFixed(2)}
                    </strong>
                    <button onClick={() => removeItem(item.id)}>
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </section>

            <aside className="cart-summary">
              <h2>Price Details</h2>
              <p>
                Total Items <strong>{totalItems}</strong>
              </p>
              <p>
                Delivery <strong>FREE</strong>
              </p>
              <hr />
              <h3>
                Total Amount <span>₹{totalAmount.toFixed(2)}</span>
              </h3>
              <button
                className="checkout-button"
                onClick={() => alert("Checkout will be available soon!")}
              >
                Proceed to Checkout
              </button>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

export default Cart;
