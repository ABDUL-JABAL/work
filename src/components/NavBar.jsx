import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';


export default function NavBar() {
const { items } = useCart();
const qty = items.reduce((s, i) => s + i.qty, 0);
return (
<nav className="nav">
<div className="nav-inner">
<Link to="/" className="brand">ABC Shop</Link>
<div className="links">
<Link to="/products">Products</Link>
<Link to="/cart">Cart{qty > 0 ? ` (${qty})` : ''}</Link>
<Link to="/profile">Profile</Link>
</div>
</div>
</nav>
);
}