export default function Cart({ cart, onPlus, onMinus, onBack, onCheckout }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="cart-page">
      <h2>Your Cart</h2>

      {cart.length === 0 && <p>Your cart is empty.</p>}

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.name} className="cart-img" />

          <div className="cart-info">
            <h3>{item.name}</h3>
            <p>₦{item.price.toLocaleString()}</p>
          </div>

          <div className="qty">
            <button onClick={() => onMinus(item.id)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => onPlus(item.id)}>+</button>
          </div>

          <p className="line-price">
            ₦{(item.price * item.quantity).toLocaleString()}
          </p>
        </div>
      ))}

      <h3 className="cart-total">Total: ₦{total.toLocaleString()}</h3>

      <div className="cart-actions">
        <button onClick={onBack}>Continue shopping</button>
        {cart.length > 0 && <button onClick={onCheckout}>Checkout</button>}
      </div>
    </section>
  );
}