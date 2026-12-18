
import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function Layout() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("solarCart")) || [];
    } catch {
      return [];
    }
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(
          "https://solarstore.onrender.com/api/products"
        );

        if (!response.ok) {
          throw new Error("Could not fetch products.");
        }

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  useEffect(() => {
    localStorage.setItem("solarCart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(product) {
    setCart(previousCart => {
      const existing = previousCart.find(
        item => item.id === product.id
      );

      if (existing) {
        return previousCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart(previousCart =>
      previousCart.filter(item => item.id !== id)
    );
  }

  function updateQuantity(id, quantity) {
    if (quantity < 1) return;

    setCart(previousCart =>
      previousCart.map(item =>
        item.id === id
          ? { ...item, quantity }
          : item
      )
    );
  }

  function clearCart() {
    setCart([]);
  }

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const context = {
    products,
    cart,
    cartCount,
    cartTotal,
    loading,
    error,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart
  };

  return (
    <>
      <Navbar cartCount={cartCount} />
      <main>
        <Outlet context={context} />
      </main>
      <footer>
        <p>© 2026 SolarStore. Powering a brighter future.</p>
      </footer>
    </>
  );
}

export default Layout;
