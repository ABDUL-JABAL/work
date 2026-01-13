import React from 'react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, removeFromCart, clearCart } = useCart();

  if (items.length === 0) return <div><h2>Your cart is empty</h2></div>;

  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div>
      <h2>Your Cart</h2>
      <ul>
        {items.map(i => (
          <li key={i.id}>
            {i.name} — {i.qty} × ${i.price}
            <button onClick={() => removeFromCart(i.id)} className="small">Remove</button>
          </li>
        ))}
      </ul>
      <div className="cart-total">Total: ${total}</div>
      <button onClick={clearCart} className="btn btn-ghost">Clear cart</button>
    </div>
  );
}