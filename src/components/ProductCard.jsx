import React from 'react';
import { Link } from 'react-router-dom';


export default function ProductCard({ p }) {
return (
<article className="product-card">
<h3>{p.name}</h3>
<p className="price">${p.price}</p>
<p className="desc">{p.description}</p>
<div className="card-actions">
<Link to={`/product/${p.id}`}>View</Link>
</div>
</article>
);
}