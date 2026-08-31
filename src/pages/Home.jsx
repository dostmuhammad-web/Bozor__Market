import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import { categories, products } from '../data/mockData.js';
import ProductCard from '../components/ProductCard.jsx';
import './Home.css';

export default function Home(){
  const { popular, discounted, newest } = useMemo(()=>{
    return {
      popular: [...products].sort((a,b)=>b.reviewsCount-a.reviewsCount).slice(0,8),
      discounted: products.filter(p=>p.discount>15).slice(0,8),
      newest: products.slice(0,8),
    }
  },[]);

  const catCounts = useMemo(()=>{
    const m={};
    for(const p of products) m[p.category]=(m[p.category]||0)+1;
    return m;
  },[]);

  return (
    <div className="home">
      <div className="container">
        <section className="hero">
          <div className="hero-card">
            <div className="hero-text">
              <span className="hero-kicker">Yozgi sale • 1250+ mahsulot • 14–24 avgust</span>
              <h1>Yozning eng <span>yorqin</span> chegirmalari</h1>
              <p>1250+ mahsulot, 1 kunda yetkazish, 12 oyga bo‘lib to‘lash. Bozor — xarid quvonchi. Har kuni 100+ yangi mahsulot.</p>
              <div className="hero-actions">
                <Link to="/products" className="btn-primary">Xaridni boshlash →</Link>
                <span className="hero-note">💳 0% muddat • 🚚 bepul yetkazish 500 ming+</span>
              </div>
            </div>
            <div className="hero-visual">
              <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&auto=format&fit=crop&q=60" alt="hero" loading="eager" onError={e=>e.currentTarget.src='https://placehold.co/700x400/7000ff/ffffff?text=BOZOR+Sale'} />
              <div className="hero-float">-50% <small>gacha • 1250 mahsulot</small></div>
            </div>
          </div>
        </section>

        <section>
          <div className="section-head"><h2>Kategoriyalar</h2><Link to="/products" className="see-all">Barchasi →</Link></div>
          <div className="cat-grid">
            {categories.map(c=> (
              <Link key={c._id} to={`/products?category=${c.slug}`} className="cat-card">
                <span className="cat-icon">{c.icon}</span>
                <span className="cat-name">{c.name}</span>
                <small>{(catCounts[c.slug]||0).toLocaleString('uz-UZ')} mahsulot</small>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <div className="section-head"><h2>🔥 Mashhur — ko‘p sotilgan</h2><Link to="/products?sort=popular" className="see-all">Ko‘proq</Link></div>
          <div className="product-grid">{popular.map(p=> <ProductCard key={p._id} product={p} />)}</div>
        </section>

        <section className="banner-mini">
          <div><h3>500 000 so‘mdan yuqori buyurtmaga — yetkazish bepul!</h3><p>Toshkent, Samarqand, Buxoro, Andijon — ertaga qo‘lingizda • 1250 mahsulotdan tanlang</p></div>
          <Link to="/products?discount=true" className="btn-outline" style={{background:'white'}}>Chegirmalarni ko‘rish</Link>
        </section>

        <section>
          <div className="section-head"><h2>💛 Chegirmadagilar</h2><Link to="/products?discount=true" className="see-all">Barcha chegirmalar</Link></div>
          <div className="product-grid">{discounted.map(p=> <ProductCard key={p._id} product={p} />)}</div>
        </section>

        <section>
          <div className="section-head"><h2>✨ Yangi kelganlar</h2><Link to="/products" className="see-all">Yangilar</Link></div>
          <div className="product-grid">{newest.map(p=> <ProductCard key={p._id} product={p} />)}</div>
        </section>
      </div>
    </div>
  );
}
