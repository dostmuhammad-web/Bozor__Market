import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products, categories } from '../data/mockData.js';
import { useCart } from '../context/CartContext.jsx';
import { useFavorite } from '../context/FavoriteContext.jsx';
import ProductCard from '../components/ProductCard.jsx';
import './ProductDetails.css';

export default function ProductDetails(){
  const { id } = useParams();
  const product = products.find(p=>p._id===id);
  const [qty,setQty]=useState(1);
  const [active,setActive]=useState(0);
  const [tab,setTab]=useState('desc');
  const { addToCart } = useCart();
  const { toggle, isFav } = useFavorite();
  const [reviews,setReviews]=useState([
    { _id:'r1', user:{name:'Aziza'}, rating:5, comment:'Juda zo‘r, tavsiya qilaman! Tez keldi.', createdAt: new Date().toISOString() },
    { _id:'r2', user:{name:'Bekzod'}, rating:4, comment:'Sifati yaxshi, narxi ham maqsadga muvofiq.', createdAt: new Date().toISOString() },
  ]);
  const [rating,setRating]=useState(5);
  const [comment,setComment]=useState('');

  const similar = useMemo(()=> products.filter(p=>p.category===product?.category && p._id!==id).slice(0,4), [id, product]);

  if(!product) return <div className="container page"><h2>Mahsulot topilmadi</h2><Link to="/products" className="btn-primary">Barcha mahsulotlar</Link></div>;
  const fav = isFav(product._id);

  return (
    <div className="container product-details">
      <div className="pd-top glass">
        <div className="pd-gallery">
          <img src={product.images[active] || product.images[0]} className="main-img" alt={product.name} onError={e=>e.currentTarget.src=`https://placehold.co/600x600/7000ff/ffffff?text=${encodeURIComponent(product.brand)}`} />
          <div className="thumbs">{product.images.map((im,i)=> <img key={i} src={im} onClick={()=>setActive(i)} className={i===active?'active':''} alt="" onError={e=>e.currentTarget.src=`https://placehold.co/100x100/7000ff/ffffff?text=${encodeURIComponent(product.brand)}`} />)}</div>
        </div>
        <div className="pd-info">
          <div className="pd-brand">{product.brand} • {categories.find(c=>c.slug===product.category)?.name}</div>
          <h1>{product.name}</h1>
          <div className="pd-rating">★ {product.rating} <span>({product.reviewsCount} sharh)</span> • Sotuvchi <b>{product.seller.name}</b> {product.seller.isVerified && <span className="verified">✓ verified</span>}</div>
          <div className="pd-price">
            <span className="now">{product.price.toLocaleString('uz-UZ')} so'm</span>
            {product.oldPrice && <span className="old">{product.oldPrice.toLocaleString('uz-UZ')} so'm</span>}
            {product.discount>0 && <span className="disc">−{product.discount}%</span>}
          </div>
          <div className="pd-month">Oyiga {Math.round(product.price/12).toLocaleString('uz-UZ')} so‘mdan • 0% muddat</div>
          <div className="pd-stock">{product.stock>0 ? `✅ Omborda: ${product.stock} dona • Tez yetkazish` : '❌ Sotuvda yo‘q'}</div>

          <div className="qty-row"><button onClick={()=>setQty(Math.max(1,qty-1))}>−</button><span>{qty}</span><button onClick={()=>setQty(Math.min(product.stock, qty+1))}>+</button><span className="qty-hint">dona</span></div>

          <div className="pd-actions">
            <button className="btn-primary" onClick={async()=>{ await addToCart(product._id, qty); alert('Savatga qo‘shildi'); }}>Savatga qo‘shish</button>
            <Link to="/cart" onClick={async()=>{ await addToCart(product._id, qty); }} className="btn-outline">Hoziroq sotib olish</Link>
            <button className={`fav2 ${fav?'on':''}`} onClick={()=>toggle(product._id)}>{fav?'♥ Sevimlida':'♡ Sevimliga'}</button>
          </div>

          <div className="pd-perks"><span>🚚 1 kunda yetkazish</span><span>↩️ 15 kun qaytarish</span><span>🛡️ 12 oy kafolat</span></div>
        </div>
      </div>

      <div className="pd-tabs glass">
        <div className="tabs-head">
          <button className={tab==='desc'?'active':''} onClick={()=>setTab('desc')}>Tavsif</button>
          <button className={tab==='spec'?'active':''} onClick={()=>setTab('spec')}>Xususiyatlar</button>
          <button className={tab==='rev'?'active':''} onClick={()=>setTab('rev')}>Sharhlar ({reviews.length})</button>
        </div>
        <div className="tabs-body">
          {tab==='desc' && <p className="pd-desc">{product.description} — original, sertifikatlangan mahsulot. Bozor kafolati bilan, tez va bepul yetkazish.</p>}
          {tab==='spec' && <div className="spec-grid"><div><b>Brend</b> {product.brand}</div><div><b>Kategoriya</b> {product.category}</div><div><b>Omborda</b> {product.stock} dona</div><div><b>Reyting</b> {product.rating}</div><div><b>Kafolat</b> 12 oy</div><div><b>Yetkazish</b> 1 kun</div></div>}
          {tab==='rev' && (
            <div>
              <form onSubmit={(e)=>{ e.preventDefault(); if(!comment.trim()) return; setReviews([{ _id: Date.now().toString(), user:{name:'Siz'}, rating:Number(rating), comment, createdAt:new Date().toISOString() }, ...reviews]); setComment(''); }} className="review-form">
                <select value={rating} onChange={e=>setRating(e.target.value)}><option value={5}>5 ★</option><option value={4}>4 ★</option><option value={3}>3 ★</option><option value={2}>2 ★</option><option value={1}>1 ★</option></select>
                <input value={comment} onChange={e=>setComment(e.target.value)} placeholder="Fikringizni yozing..." required />
                <button className="btn-primary" type="submit">Yuborish</button>
              </form>
              <div className="reviews-list">{reviews.map(r=> <div key={r._id} className="review-item"><b>{r.user.name}</b> — {r.rating} ★<p>{r.comment}</p><small>{new Date(r.createdAt).toLocaleDateString('uz-UZ')}</small></div>)}</div>
            </div>
          )}
        </div>
      </div>

      <h3 style={{marginTop:22}}>O‘xshash mahsulotlar</h3>
      <div className="product-grid" style={{marginTop:12}}>{similar.map(p=> <ProductCard key={p._id} product={p} />)}</div>
    </div>
  );
}
