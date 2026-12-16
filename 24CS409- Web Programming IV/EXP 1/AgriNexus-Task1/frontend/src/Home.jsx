
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const products = [
  { id: 1, name: "Fresh Tomato", price: "₹25/kg", image: "/images/fresh-tomatoes.webp", keywords: "tomato tomatoes vegetable" },
  { id: 2, name: "Broccoli", price: "₹60/kg", image: "/images/fresh-broccoli.webp", keywords: "broccoli vegetable" },
  { id: 3, name: "Fresh Pumpkin", price: "₹30/kg", image: "/images/farmer-produce.webp", keywords: "pumpkin fresh vegetable" },
];

function App() {
  const navigate = useNavigate();

  // Get logged-in user details
  let user = null;

  try {
    user = JSON.parse(sessionStorage.getItem("user") || "null");
  } catch {
    user = null;
  }

  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");

  const filteredProducts = useMemo(
    () => products.filter((product) =>
      `${product.name} ${product.keywords}`.toLowerCase().includes(search.toLowerCase())
    ),
    [search]
  );

  const addToCart = (product) => {
    setCart((current) => [...current, product]);
    setMessage(`${product.name} added to your basket`);
    window.setTimeout(() => setMessage(""), 2200);
  };

  // Logout function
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
              aria-label="Search products"
              placeholder="Search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>

          <button
            className="basket-button"
            aria-label={`Shopping basket with ${cart.length} items`}
            onClick={() => setMessage(`Your basket has ${cart.length} item(s).`)}
          >
            <span className="basket-icon">♧</span>
            {cart.length > 0 && <span className="cart-count">{cart.length}</span>}
          </button>

          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>

        </header>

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

            <h1>The Fresh Healthy<br />Food Delivery</h1>

            <p>
              Get your fresh grocery items at your home in
              sufficient cost and superfast delivery...
            </p>

            <a className="order-button" href="#products">
              ORDER NOW
            </a>

            <div className="product-row" id="products">
              {filteredProducts.length ? (
                filteredProducts.map((product) => (
                  <article className="product-card" key={product.id}>
                    <div className="product-image-wrap">
                      <img src={product.image} alt={product.name} />
                    </div>

                    <h2>{product.name}</h2>
                    <span className="product-line" />
                    <strong>{product.price}</strong>
                    <small>Fresh from farm</small>

                    <button
                      className="add-button"
                      onClick={() => addToCart(product)}
                      aria-label={`Add ${product.name} to basket`}
                    >
                      +
                    </button>
                  </article>
                ))
              ) : (
                <p className="no-results">No matching products found.</p>
              )}
            </div>
          </div>
        </section>

        <footer className="footer" id="contact">
          <span>Fresh from farmers. Delivered with care.</span>
          <span>© 2026 AgriNexus</span>
        </footer>
      </section>

      {message && <div className="toast" role="status">{message}</div>}
    </main>
  );
}

export default App;
