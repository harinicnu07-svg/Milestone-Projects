import React, { useEffect, useState, createContext, useContext } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
  useNavigate
} from "react-router-dom";
import "./App.css";

const CartContext = createContext();

const API = "https://fakestoreapi.com";

function useCart() {
  return useContext(CartContext);
}

// Navigation bar
function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">ShopEase</Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/">Products</Link>
        <Link to="/cart">
          Cart 🛒 <span className="cart-count">{cart.reduce((s, p) => s + p.quantity, 0)}</span>
        </Link>
      </div>
    </nav>
  );
}

// Home page
function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const [productResponse, categoryResponse] = await Promise.all([
          fetch(`${API}/products`),
          fetch(`${API}/products/categories`)
        ]);

        if (!productResponse.ok || !categoryResponse.ok) {
          throw new Error("Unable to load products");
        }

        const productData = await productResponse.json();
        const categoryData = await categoryResponse.json();

        setProducts(productData);
        setCategories(categoryData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  let filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "all" || product.category === category;

    const matchesSearch =
      product.title.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (sort === "rating") {
    filteredProducts.sort((a, b) => b.rating.rate - a.rating.rate);
  }

  return (
    <div>
      <section className="hero">
        <div>
          <h1>Discover Your Style</h1>
          <p>Find the best products at amazing prices.</p>
          <a href="#products" className="hero-btn">Shop Now</a>
        </div>
      </section>

      <main className="container" id="products">
        <h2>Our Products</h2>

        <div className="filters">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Sort Products</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {loading && <h3 className="message">Loading products...</h3>}

        {error && <h3 className="error">{error}</h3>}

        {!loading && !error && filteredProducts.length === 0 && (
          <h3 className="message">No products found.</h3>
        )}

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.title} />
                <h3>{product.title}</h3>
              </Link>

              <p className="price">${product.price.toFixed(2)}</p>
              <p>⭐ {product.rating.rate} ({product.rating.count})</p>

              <div className="card-actions">
                <Link to={`/product/${product.id}`} className="details-btn">
                  View Details
                </Link>

                <button onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

// Product details page
function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    async function getProduct() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API}/products/${id}`);

        if (!response.ok) throw new Error("Product not found");

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getProduct();
  }, [id]);

  if (loading) return <h2 className="message">Loading product...</h2>;
  if (error) return <h2 className="error">{error}</h2>;
  if (!product) return null;

  return (
    <div className="details-container">
      <img src={product.image} alt={product.title} />

      <div className="details-info">
        <h1>{product.title}</h1>
        <p className="category">{product.category}</p>
        <h2 className="price">${product.price.toFixed(2)}</h2>
        <p>⭐ {product.rating.rate} / 5</p>
        <p>{product.description}</p>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

        <Link to="/" className="back-link">← Continue Shopping</Link>
      </div>
    </div>
  );
}

// Cart page
function Cart() {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h1>Your Cart is Empty 🛒</h1>
        <p>Add some products to your shopping cart.</p>
        <Link to="/" className="hero-btn">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="container cart-container">
      <h1>Shopping Cart</h1>

      {cart.map((product) => (
        <div className="cart-item" key={product.id}>
          <img src={product.image} alt={product.title} />

          <div className="cart-info">
            <h3>{product.title}</h3>
            <p>${product.price.toFixed(2)}</p>

            <div className="quantity">
              <button
                onClick={() => updateQuantity(product.id, -1)}
              >−</button>

              <span>{product.quantity}</span>

              <button
                onClick={() => updateQuantity(product.id, 1)}
              >+</button>
            </div>

            <button
              className="remove-btn"
              onClick={() => removeFromCart(product.id)}
            >
              Remove
            </button>
          </div>

          <h3>${(product.price * product.quantity).toFixed(2)}</h3>
        </div>
      ))}

      <div className="cart-total">
        <h2>Total: ${total.toFixed(2)}</h2>
        <button onClick={() => navigate("/checkout")}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

// Checkout page
function Checkout() {
  const { cart, clearCart } = useCart();
  const [ordered, setOrdered] = useState(false);

  const total = cart.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  function placeOrder(e) {
    e.preventDefault();

    if (cart.length === 0) return;

    clearCart();
    setOrdered(true);
  }

  if (ordered) {
    return (
      <div className="empty-cart">
        <h1>🎉 Order Placed Successfully!</h1>
        <p>Thank you for shopping with ShopEase.</p>
        <Link to="/" className="hero-btn">Continue Shopping</Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty.</h2>
        <Link to="/" className="hero-btn">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h1>Checkout</h1>

      <form onSubmit={placeOrder}>
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email Address" required />
        <input type="text" placeholder="Phone Number" required />
        <textarea placeholder="Delivery Address" required />

        <h2>Total Amount: ${total.toFixed(2)}</h2>

        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}

// Main application
function AppContent() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(product) {
    setCart((previous) => {
      const existing = previous.find((p) => p.id === product.id);

      if (existing) {
        return previous.map((p) =>
          p.id === product.id
            ? { ...p, quantity: p.quantity + 1 }
            : p
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });
  }

  function updateQuantity(id, change) {
    setCart((previous) =>
      previous
        .map((p) =>
          p.id === id
            ? { ...p, quantity: p.quantity + change }
            : p
        )
        .filter((p) => p.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCart((previous) => previous.filter((p) => p.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <CartContext.Provider
      value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart }}
    >
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="*" element={<h2 className="message">Page Not Found</h2>} />
      </Routes>

      <footer>
        <p>© 2026 ShopEase. All Rights Reserved.</p>
      </footer>
    </CartContext.Provider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}