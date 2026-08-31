import { Link } from 'react-router-dom';
import { memo, useCallback, useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { useFavorite } from '../context/FavoriteContext.jsx';
import './ProductCard.css';

const fallback = (brand) => `https://placehold.co/600x600/7000ff/ffffff?text=${encodeURIComponent(brand || 'BOZOR')}`;

function ProductCard({ product }){
  const { addToCart } = useCart();
  const { toggle, isFav } = useFavorite();
  const [imgErr,setImgErr]=useState(false);
  const fav = isFav(product._id);
  const discount = product.oldPrice ? Math.round(((product.oldPrice - product.price)/product.oldPrice)*100) : product.discount;

  const onFav = useCallback(async (e) => { e.preventDefault(); e.stopPropagation(); await toggle(product._id); }, [toggle, product._id]);
  const onCart = useCallback(async (e) => { e.preventDefault(); e.stopPropagation(); await addToCart(product._id, 1); }, [addToCart, product._id]);

  return (
    <Link to={`/products/${product._id}`} className="pcard" aria-label={product.name}>
      <div className="pcard-media">
        <img
          src={imgErr ? fallback(product.brand) : product.images[0]}
          alt={product.name}
          loading="lazy"
          decoding="async"
          width="300"
          height="300"
          onError={()=>setImgErr(true)}
        />
        <div className="pcard-top">
          {discount>0 && <span className="pcard-discount">−{discount}%</span>}
          <button className={`pcard-fav ${fav?'on':''}`} onClick={onFav} aria-label="Sevimli">{fav ? '♥' : '♡'}</button>
        </div>
        <span className="pcard-badge">Bozorda • 12 oy muddat</span>
      </div>
      <div className="pcard-body">
        <h3 className="pcard-title">{product.name}</h3>
        <div className="pcard-meta">★ {product.rating} <span>· {product.reviewsCount} sharh</span> <em>{product.brand}</em></div>
        <div className="pcard-price">
          <span className="now">{product.price.toLocaleString('uz-UZ')} so'm</span>
          {product.oldPrice && <span className="old">{product.oldPrice.toLocaleString('uz-UZ')} so'm</span>}
        </div>
        <div className="pcard-monthly">{Math.round(product.price/12).toLocaleString('uz-UZ')} so'm/oy</div>
        <button className="pcard-cart" onClick={onCart}>Savatga +</button>
      </div>
    </Link>
  );
}

export default memo(ProductCard);
