import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import NavBar from './components/NavBar';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductPage from './pages/ProductPage';
import Reviews from './pages/Reviews';
import Cart from './pages/Cart';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import LegacyRedirect from "./components/LegacyRedirect";

function App() {
return (
<div>
<NavBar />
<main style={{ padding: '1rem' }}>
<Routes>
<Route path="/" element={<Home />} />


{/* redirect old shop path to /products */}
<Route path="/shop" element={<Navigate to="/products" replace />} />


<Route path="/products" element={<Products />} />


{/* single product with nested child route for reviews */}
<Route path="/product/:id/*" element={<ProductPage />}>
{/* nested route lives inside ProductPage via Outlet */}
<Route path="reviews" element={<Reviews />} />
</Route>


<Route path="/cart" element={<Cart />} />
<Route path="/profile" element={<Profile />} />


{/* Legacy slug redirect example: /product-old/2 -> /product/2 */}
<Route
path="/product-old/:id"
element={<LegacyRedirect />}
/>


{/* catch-all 404 */}
<Route path="*" element={<NotFound />} />
</Routes>
</main>
</div>
);
}

export default App;