import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';


export default function Products() {
const [searchParams, setSearchParams] = useSearchParams();


const category = searchParams.get('category') || '';
const minPrice = Number(searchParams.get('minPrice') || 0);


const filtered = products.filter(p => {
return (category ? p.category === category : true) && p.price >= minPrice;
});


function setFilter(cat) {
const params = {};
if (cat) params.category = cat;
setSearchParams(params);
}


return (
<div>
<h2>Products</h2>
<div className="product-controls">
<div>
<strong>Filter:</strong>
<button onClick={() => setFilter('')} className="small">All</button>
<button onClick={() => setFilter('home')} className="small">Home</button>
<button onClick={() => setFilter('electronics')} className="small">Electronics</button>
<button onClick={() => setFilter('craft')} className="small">Craft</button>
</div>
<div>
<Link to="/products?minPrice=10">Show items ≥ $10</Link>
</div>
</div>


<div className="product-grid">
{filtered.map(p => <ProductCard key={p.id} p={p} />)}
{filtered.length === 0 && <p>No products match your filters.</p>}
</div>
</div>
);
}