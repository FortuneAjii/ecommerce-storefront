import { useState } from "react";
import { products } from "./products";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Confirmation from "./components/Confirmation";
import "./App.css";

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("shop");
  const [order, setOrder] = useState(null);

  const categories = ["All", "Men", "Women", "Children", "Unisex"];

  const shownProducts = products.filter((product) => {
    const matchesCategory = category === "All" || product.category === category;
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  function addToCart(product) {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  function plusOne(id) {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function minusOne(id) {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

function placeOrder(name, address) {
  setOrder({
    name: name,
    address: address,
    items: cart,
    total: total,
    number: Math.floor(Math.random() * 900000) + 100000,
  });
  setCart([]);
  setPage("confirmation");
}

 if (page === "cart") {
  return (
    <main>
      <Cart
        cart={cart}
        onPlus={plusOne}
        onMinus={minusOne}
        onBack={() => setPage("shop")}
        onCheckout={() => setPage("checkout")}
      />
    </main>
  );
}
if (page === "checkout") {
  return (
    <main>
      <Checkout
        total={total}
        onPlaceOrder={placeOrder}
        onBack={() => setPage("cart")}
      />
    </main>
  );
}

if (page === "confirmation") {
  return (
    <main>
      <Confirmation order={order} onDone={() => setPage("shop")} />
    </main>
  );
}
 return (
  <>
    <header>
      <img src="thriftFindr-logo2.png" alt="thriftFindr" height="70" width="250"></img>

      <input
        placeholder="Search products here"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button  class="cart" onClick={() => setPage("cart")}>
        Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
      </button>
    </header>

    <main>
      <div className="categories">
        {categories.map((name) => (
          <button
          key={name}
          className={category === name ? "categorybtn active" : "categorybtn"}
          onClick={() => setCategory(name)}
          >
          {name}
          </button>
        ))}
      </div>

      <div className="grid">
        {shownProducts.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={addToCart} />
        ))}
      </div>

      {shownProducts.length === 0 && <p>No products found.</p>}
    </main>
  </>
);
}