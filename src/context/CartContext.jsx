import { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { products as mockProducts } from '../data/mockData.js';
import { useAuth } from './AuthContext.jsx';

const CartContext = createContext();
const KEY = 'bozor_cart';

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState(() => {
    try { const s = localStorage.getItem(KEY); return s ? JSON.parse(s) : { items: [] }; } catch { return { items: [] }; }
  });

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(cart)); }, [cart]);

  const productMap = useMemo(()=>{
    const m=new Map();
    for(const p of mockProducts) m.set(p._id,p);
    return m;
  },[]);

  const hydrated = useMemo(()=>{
    const items = cart.items.map(it => {
      const id = it.product?._id || it.product;
      const prod = productMap.get(id);
      return prod ? { product: prod, quantity: it.quantity } : null;
    }).filter(Boolean);
    return { items };
  },[cart, productMap]);

  const addToCart = async (productId, quantity = 1) => {
    setCart(prev => {
      const existing = prev.items.find(i => (i.product?._id || i.product) === productId);
      if (existing) return { items: prev.items.map(i => (i.product?._id || i.product) === productId ? { ...i, quantity: i.quantity + quantity } : i) };
      return { items: [...prev.items, { product: productId, quantity }] };
    });
  };

  const updateQty = async (productId, quantity) => {
    if (quantity <= 0) return removeFromCart(productId);
    setCart(prev => ({ items: prev.items.map(i => (i.product?._id || i.product) === productId ? { ...i, quantity } : i) }));
  };

  const removeFromCart = async (productId) => {
    setCart(prev => ({ items: prev.items.filter(i => (i.product?._id || i.product) !== productId) }));
  };

  const clearCart = async () => setCart({ items: [] });

  const count = hydrated.items.reduce((a, c) => a + c.quantity, 0);
  const total = hydrated.items.reduce((a, c) => a + c.product.price * c.quantity, 0);

  return (
    <CartContext.Provider value={{ cart: hydrated, rawCart: cart, addToCart, updateQty, removeFromCart, clearCart, count, total }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
