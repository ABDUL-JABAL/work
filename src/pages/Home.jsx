import React from 'react';
import { Link } from 'react-router-dom';


export default function Home() {
return (
<div className="home-hero">
<div className="hero-inner">
<h1>Welcome to ABC Shop — Kayonza</h1>
<p>Locally sourced goods and essentials. Fast delivery across Eastern Province.</p>
<div className="hero-actions">
<Link to="/products" className="btn">Browse Products</Link>
<Link to="/profile" className="btn btn-ghost">Your Profile</Link>
</div>
</div>
</div>
);
}