export default function Cart({ cart, onPlus, onMinus, onBack, onCheckout }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section>
      <h2>Your Cart</h2>

      {cart.length === 0 && <p>Your cart is empty.</p>}

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
         <span>
  <img src={item.image} alt={item.name} className="cart-img" />
  {item.name}
</span>
          <span>
            <button onClick={() => onMinus(item.id)}>-</button>
            {" "}{item.quantity}{" "}
            <button onClick={() => onPlus(item.id)}>+</button>
          </span>
          <span>₦{item.price * item.quantity}</span>
        </div>
      ))}

      <h3>Total: ₦{total}</h3>
      <button onClick={onBack}>Continue shopping</button>
      {cart.length > 0 && <button onClick={onCheckout}>Checkout</button>}
    </section>
  );
}