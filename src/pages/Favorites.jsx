import { useFavorite } from '../context/FavoriteContext.jsx';
import { products } from '../data/mockData.js';
import ProductCard from '../components/ProductCard.jsx';

export default function Favorites(){
  const { ids } = useFavorite();
  const favProducts = products.filter(p=> ids.includes(p._id));

  return (
    <div className="container page">
      <h2>Saralanganlar <span className="count-badge">{favProducts.length}</span></h2>
      {favProducts.length===0 ? (
        <div className="empty-cart glass" style={{marginTop:16}}>
          <div style={{fontSize:48}}>♡</div>
          <h3>Hali saralangan yo‘q</h3><p>Yoqgan mahsulotlardagi ♡ tugmasini bosing</p>
        </div>
      ) : (
        <div className="product-grid" style={{marginTop:16, display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(212px,1fr))', gap:14}}>
          {favProducts.map(p=> <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  );
}
