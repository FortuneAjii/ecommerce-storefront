import { useState } from "react";

export default function Checkout({ total, onPlaceOrder, onBack }) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onPlaceOrder(name, address);
  }

  return (
    <section class= "checkout">
      <h2>Checkout</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          placeholder="Delivery address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />
        <h3>Total: ₦{total}</h3>
        <button type="submit">Place order</button>
      </form>

      <button onClick={onBack}>Back to cart</button>
    </section>
  );
}