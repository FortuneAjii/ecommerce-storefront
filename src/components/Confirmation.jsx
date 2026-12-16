export default function Confirmation({ order, onDone }) {
  return (
    <section>
      <h2>Order confirmed!!</h2>
      <p>Thank you, {order.name}!</p>
      <p>Order number: {order.number}</p>
      <p>Delivering to: {order.address}</p>

      {order.items.map((item) => (
        <p key={item.id}>
          {item.name} x {item.quantity}
        </p>
      ))}

      <h3>Total: ₦{order.total}</h3>
      <p>Note: no payment will be taken because this is not a real store.</p>
      <button onClick={onDone}>Back to shop</button>
    </section>
  );
}