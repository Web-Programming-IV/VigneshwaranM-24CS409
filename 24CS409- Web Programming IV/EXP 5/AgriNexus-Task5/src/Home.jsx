import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const products = [
  {
    id: 1,
    name: "Fresh Tomato",
    price: "₹25/kg",
    image: "/images/fresh-tomatoes.webp",
    keywords: "tomato tomatoes vegetable",
  },
  {
    id: 2,
    name: "Broccoli",
    price: "₹60/kg",
    image: "/images/fresh-broccoli.webp",
    keywords: "broccoli vegetable",
  },
  {
    id: 3,
    name: "Fresh Pumpkin",
    price: "₹30/kg",
    image: "/images/farmer-produce.webp",
    keywords: "pumpkin fresh vegetable",
  },
];

function App() {
  const navigate = useNavigate();

  let user = null;

  try {
    user = JSON.parse(sessionStorage.getItem("user") || "null");
  } catch {
    user = null;
  }

  const [search, setSearch] = useState("");
  const [cart, setCart] = useState(() => {
  try {
    return JSON.parse(
      localStorage.getItem("agrinexusCart") || "[]"
    );
  } catch {
    return [];
  }
});

useEffect(() => {
  localStorage.setItem("agrinexusCart", JSON.stringify(cart));
}, [cart]);
  const [message, setMessage] = useState("");
  const [cartOpen, setCartOpen] = useState(false);

  const getPrice = (price) =>
    Number(price.replace("₹", "").replace("/kg", ""));

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalAmount = cart.reduce(
    (sum, item) => sum + getPrice(item.price) * item.quantity,
    0
  );

  const filteredProducts = useMemo(
    () =>
      products.filter((product) =>
        `${product.name} ${product.keywords}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [search]
  );

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });

    setMessage(`${product.name} added to your basket`);

    window.setTimeout(() => setMessage(""), 2200);
  };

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
    setCart((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    navigate("/");
  };

  return (
    <main className="page-shell">
      <div className="decor decor-one" />
      <div className="decor decor-two" />

      <section className="store-panel">

        <header className="navbar">
          <a className="brand" href="#home">
            <span>AGRI</span>NEXUS
          </a>

          <div className="user-info">
            <span>Welcome, {user?.name || "User"}</span>
            <small>{user?.role || "Member"}</small>
          </div>

          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#service">Service</a>
            <a href="#products">Categories</a>
            <a href="#contact">Contact Us</a>
          </nav>

          <label className="search-box">
            <span className="search-icon">⌕</span>
            <input
              type="text"
              placeholder="Search"
              aria-label="Search products"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />
          </label>

          <button
  type="button"
  className="basket-button"
  aria-label={`Open cart with ${totalItems} items`}
  onClick={() => navigate("/cart")}
>
  <span className="basket-icon">♧</span>

  {totalItems > 0 && (
    <span className="cart-count">
      {totalItems}
    </span>
  )}
</button>

          <button
            type="button"
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </header>

        {cartOpen && (
          <div className="cart-panel">

            <div className="cart-header">
              <h2>My Shopping Cart</h2>

              <button
                type="button"
                className="cart-close"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-cart">
                Your cart is empty.
              </p>
            ) : (
              <>
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>

                    <div className="cart-item-details">
                      <strong>{item.name}</strong>
                      <p>{item.price}</p>

                      <div className="quantity-controls">
                        <button
                          type="button"
                          onClick={() =>
                            decreaseQuantity(item.id)
                          }
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          onClick={() =>
                            increaseQuantity(item.id)
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="cart-item-actions">
                      <strong>
                        ₹
                        {(
                          getPrice(item.price) * item.quantity
                        ).toFixed(2)}
                      </strong>

                      <button
                        type="button"
                        className="remove-item"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>

                  </div>
                ))}

                <div className="cart-total">
                  <p>Total Items: {totalItems}</p>

                  <h3>
                    Total Amount: ₹{totalAmount.toFixed(2)}
                  </h3>

                  <button
                    type="button"
                    className="clear-cart-button"
                    onClick={() => setCart([])}
                  >
                    Clear Cart
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        <section className="hero" id="home">

          <div className="farmer-area">
            <div className="farmer-circle" />

            <img
              className="farmer-image"
              src="/images/farmer-produce.webp"
              alt="Farmer holding fresh vegetables"
            />
          </div>

          <div className="hero-content" id="service">

            <span className="tiny-dot dot-orange" />

            <h1>
              The Fresh Healthy
              <br />
              Food Delivery
            </h1>

            <p>
              Get your fresh grocery items at your home in
              sufficient cost and superfast delivery...
            </p>

            <a className="order-button" href="#products">
              ORDER NOW
            </a>

            <div className="product-row" id="products">

              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <article
                    className="product-card"
                    key={product.id}
                  >
                    <div className="product-image-wrap">
                      <img
                        src={product.image}
                        alt={product.name}
                      />
                    </div>

                    <h2>{product.name}</h2>

                    <span className="product-line" />

                    <strong>{product.price}</strong>

                    <small>Fresh from farm</small>

                    <button
                      type="button"
                      className="add-button"
                      onClick={() => addToCart(product)}
                      aria-label={`Add ${product.name} to basket`}
                    >
                      +
                    </button>
                  </article>
                ))
              ) : (
                <p className="no-results">
                  No matching products found.
                </p>
              )}

            </div>
          </div>
        </section>

        <footer className="footer" id="contact">
          <span>
            Fresh from farmers. Delivered with care.
          </span>

          <span>© 2026 AgriNexus</span>
        </footer>

      </section>

      {message && (
        <div className="toast" role="status">
          {message}
        </div>
      )}

    </main>
  );
}

export default App;

