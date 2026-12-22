
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const API_URL = "http://localhost:5001/api/products";

// Product images
const getProductImage = (name) => {
  const productName = name.toLowerCase();

  if (productName.includes("tomato")) {
    return "/images/fresh-tomatoes.webp";
  }

  if (productName.includes("broccoli")) {
    return "/images/fresh-broccoli.webp";
  }

  return "/images/farmer-produce.webp";
};

function App() {
  const navigate = useNavigate();

  // Product states
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // User information
  let user = null;

  try {
    user = JSON.parse(
      sessionStorage.getItem("user") || "null"
    );
  } catch {
    user = null;
  }

  // Search state
  const [search, setSearch] = useState("");

  // Shopping cart state
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("agrinexusCart") || "[]"
      );
    } catch {
      return [];
    }
  });

  const [message, setMessage] = useState("");

  // Fetch products from Express backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        const formattedProducts = data.map((product) => ({
          id: product._id,
          name: product.name,
          price: `₹${product.price}/kg`,
          image: getProductImage(product.name),
          keywords: `${product.name} ${product.category} ${
            product.description || ""
          }`,
        }));

        setProducts(formattedProducts);
      } catch (err) {
        console.error("Product Fetch Error:", err);

        setError(
          "Unable to load products. Please check the backend connection."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Save cart in local storage
  useEffect(() => {
    localStorage.setItem(
      "agrinexusCart",
      JSON.stringify(cart)
    );
  }, [cart]);

  // Convert price into number
  const getPrice = (price) => {
    return Number(
      String(price).replace("₹", "").replace("/kg", "")
    );
  };

  // Calculate total items
  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // Calculate total amount
  const totalAmount = cart.reduce(
    (sum, item) =>
      sum + getPrice(item.price) * item.quantity,
    0
  );

  // Search and filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      `${product.name} ${product.keywords}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [products, search]);

  // Add product to cart
  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...current,
        {
          ...product,
          quantity: 1,
        },
      ];
    });

    setMessage(`${product.name} added to your basket`);

    window.setTimeout(() => {
      setMessage("");
    }, 2200);
  };

  // Increase quantity
  const increaseQuantity = (id) => {
    setCart((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove product from cart
  const removeItem = (id) => {
    setCart((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
  };

  // Logout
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

        {/* Navigation Bar */}
        <header className="navbar">

          <a className="brand" href="#home">
            <span>AGRI</span>NEXUS
          </a>

          <div className="user-info">
            <span>
              Welcome, {user?.name || "User"}
            </span>

            <small>
              {user?.role || "Member"}
            </small>
          </div>

          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#service">Service</a>
            <a href="#products">Categories</a>
            <a href="#contact">Contact Us</a>
          </nav>

          {/* Search Box */}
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

          {/* Shopping Basket */}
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

          {/* Logout Button */}
          <button
            type="button"
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>

        </header>

        {/* Hero Section */}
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

            {/* Products from MongoDB */}
            <div className="product-row" id="products">

              {loading ? (

                <p>Loading products...</p>

              ) : error ? (

                <p className="no-results">
                  {error}
                </p>

              ) : filteredProducts.length > 0 ? (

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

        {/* Footer */}
        <footer className="footer" id="contact">

          <span>
            Fresh from farmers. Delivered with care.
          </span>

          <span>
            © 2026 AgriNexus
          </span>

        </footer>

      </section>

      {/* Cart Notification */}
      {message && (
        <div className="toast" role="status">
          {message}
        </div>
      )}

    </main>
  );
}

export default App;
