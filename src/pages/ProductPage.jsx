import React from 'react';
import { useParams, Link, Outlet } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';


export default function ProductPage() {
const { id } = useParams();
const product = products.find(p => String(p.id) === id);
const { addToCart } = useCart();


if (!product) return <div>Product not found. <Link to="/products">Back to products</Link></div>;


return (
<div className="product-page">
<h2>{product.name}</h2>
<p className="price">${product.price}</p>
<p>{product.description}</p>
<div className="product-actions">
<button onClick={() => addToCart(product)} className="btn">Add to cart</button>
<Link to="reviews" className="btn btn-ghost">See reviews</Link>
</div>


{/* nested content will render here */}
<Outlet />
</div>
);
}