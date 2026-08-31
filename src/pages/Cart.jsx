import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import './Cart.css';

export default function Cart(){
  const { cart, updateQty, removeFromCart, total } = useCart();
  if(!cart.items || cart.items.length===0) return (
    <div className="container page">
      <div className="empty-cart glass">
        <div style={{fontSize:48}}>🛒</div>
        <h2>Savat bo‘sh</h2><p>Yoqgan mahsulotlaringizni savatga qo‘shing</p>
        <Link to="/products" className="btn-primary">Xaridni boshlash</Link>
      </div>
    </div>
  );
  return (
    <div className="container cart-page">
      <h2>Savat <span className="count-badge">{cart.items.length} mahsulot</span></h2>
      <div className="cart-grid">
        <div className="cart-items">
          {cart.items.map(item=> {
            const p=item.product;
            return (
              <div key={p._id} className="cart-item glass">
                <img src={p.images[0]} alt="" />
                <div className="ci-info">
                  <Link to={`/products/${p._id}`} className="ci-name">{p.name}</Link>
                  <div className="ci-brand">{p.brand} • {p.category}</div>
                  <div className="ci-price">{p.price.toLocaleString('uz-UZ')} so'm</div>
                </div>
                <div className="ci-qty">
                  <button onClick={()=>updateQty(p._id, item.quantity-1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={()=>updateQty(p._id, item.quantity+1)}>+</button>
                </div>
                <div className="ci-total">{(p.price*item.quantity).toLocaleString('uz-UZ')} so'm</div>
                <button className="ci-remove" onClick={()=>removeFromCart(p._id)}>✕</button>
              </div>
            );
          })}
        </div>
        <div className="cart-summary glass">
          <h3>Buyurtma</h3>
          <div className="sum-row"><span>Mahsulotlar ({cart.items.length})</span><span>{total.toLocaleString('uz-UZ')} so'm</span></div>
          <div className="sum-row"><span>Yetkazish</span><span style={{color:'#0a7a3a',fontWeight:800}}>Bepul</span></div>
          <div className="sum-total"><span>Jami</span><span>{total.toLocaleString('uz-UZ')} so'm</span></div>
          <div className="sum-month">12 oyga {Math.round(total/12).toLocaleString('uz-UZ')} so‘mdan</div>
          <Link to="/checkout" className="btn-primary" style={{display:'block',textAlign:'center',marginTop:14}}>Rasmiylashtirish →</Link>
          <Link to="/products" className="btn-outline" style={{display:'block',textAlign:'center',marginTop:10}}>Xaridni davom ettirish</Link>
        </div>
      </div>
    </div>
  );
}
