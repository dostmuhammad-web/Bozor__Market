import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useFavorite } from '../context/FavoriteContext.jsx';
import { products } from '../data/mockData.js';
import useDebounce from '../hooks/useDebounce.js';
import './Header.css';

export default function Header(){
  const {user,logout}=useAuth(); const {count}=useCart(); const {count:favCount}=useFavorite();
  const [q,setQ]=useState(''); const [sugg,setSugg]=useState([]); const debounced=useDebounce(q,300); const navigate=useNavigate();

  useEffect(()=>{
    if(!debounced || debounced.length<2){ setSugg([]); return; }
    const s=debounced.toLowerCase();
    setSugg(products.filter(p=>p.name.toLowerCase().includes(s) || p.brand.toLowerCase().includes(s)).slice(0,5));
  },[debounced]);

  const onSearch=(e)=>{ e.preventDefault(); if(q.trim()) navigate(`/products?search=${encodeURIComponent(q)}`); setSugg([]); };

  return (
    <header className="header glass">
      <div className="container header-top">
        <Link to="/" className="logo">
          <span className="logo-mark">⬢</span> BOZOR <span className="logo-sub">market</span>
        </Link>
        <button className="catalog-btn" onClick={()=>navigate('/products')}>☰ Katalog</button>
        <form className="search-wrap" onSubmit={onSearch}>
          <span className="search-icon">⌕</span>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Mahsulot, brend yoki kategoriya qidiring" className="search-input" />
          <button className="search-btn" type="submit">Topish</button>
          {sugg.length>0 && (
            <div className="suggestions">
              {sugg.map(p=> (
                <Link key={p._id} to={`/products/${p._id}`} onClick={()=>setSugg([])} className="sug-item">
                  <img src={p.images[0]} alt="" onError={e=>e.currentTarget.src=`https://placehold.co/100x100/7000ff/ffffff?text=${encodeURIComponent(p.brand)}`} loading="lazy" />
                  <div className="sug-text"><span>{p.name}</span><small>{p.brand} • {p.category}</small></div>
                  <b>{p.price.toLocaleString('uz-UZ')} so'm</b>
                </Link>
              ))}
            </div>
          )}
        </form>
        <nav className="header-actions">
          {user ? <Link to="/profile" className="h-action user-pill">👤 {user.name}</Link> : <Link to="/login" className="h-action">Kirish</Link>}
          <Link to="/favorites" className="h-action icon-pill">♡<span>Saralangan</span><em>{favCount}</em></Link>
          <Link to="/cart" className="h-action cart-pill">🛒<span>Savat</span><em>{count}</em></Link>
          {user && <button onClick={logout} className="logout-btn">Chiqish</button>}
        </nav>
      </div>
      <div className="header-strip"><div className="container strip-inner"><span>🚚 Toshkent bo‘ylab 1 kunda yetkazish</span><span>↩️ 15 kun qaytarish</span><span>🛡️ Rasmiy kafolat</span></div></div>
    </header>
  );
}
