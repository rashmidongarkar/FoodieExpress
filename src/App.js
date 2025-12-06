import { useState } from "react";
import Navbar from "./NavBar";
import Contact from "./Contact";
import Cart from "./Cart";
import Footer from "./Footer";
import Home from "./Home";

function App() {
  const [cartOpen, setCartOpen] = useState(false); // toggle cart page
  const [cart, setCart] = useState([]);           // cart items
  const [page, setPage] = useState("home");       // "home" or "contact"

  // Add item to cart, merge quantity if already exists
  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
        );
      } else {
        return [...prev, item];
      }
    });
  };

  // Remove item from cart
  const removeFromCart = (id) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  return (
    <div>
      {/* Navbar with navigation and cart button */}
      <Navbar
        onCart={() => setCartOpen(!cartOpen)}
        onNavigate={setPage}
      />

      {/* Main Content */}
      {!cartOpen ? (
        page === "home" ? (
          <Home addToCart={addToCart} />
        ) : (
          <Contact />
        )
      ) : (
        <Cart cart={cart} removeFromCart={removeFromCart} />
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
