import React, { createContext, useContext, useState } from 'react';


const CartContext = createContext();
export function useCart() { return useContext(CartContext); }


export function CartProvider({ children }) {
const [items, setItems] = useState([]);


function addToCart(product) {
setItems(prev => {
const found = prev.find(p => p.id === product.id);
if (found) {
return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + 1 } : p);
}
return [...prev, { ...product, qty: 1 }];
});
}


function removeFromCart(id) {
setItems(prev => prev.filter(p => p.id !== id));
}


function clearCart() { setItems([]); }


return (
<CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart }}>
{children}
</CartContext.Provider>
);
}