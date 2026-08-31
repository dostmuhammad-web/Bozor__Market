import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { useNavigate, Link } from 'react-router-dom';
import './Checkout.css';

export default function Checkout(){
  const { cart, total, clearCart } = useCart();
  const [step,setStep]=useState(1);
  const [address,setAddress]=useState({street:'Amir Temur 108', city:'Toshkent', phone:'+998 90 123 45 67'});
  const [delivery,setDelivery]=useState('standard');
  const navigate=useNavigate();

  const payTotal = total + (delivery==='express'?20000:0);

  const submit=async()=>{
    clearCart();
    alert('Buyurtma qabul qilindi! Tez orada bog‘lanamiz.');
    navigate('/');
  };

  if(!cart.items.length) return <div className="container page"><h2>Savat bo‘sh</h2><Link to="/products" className="btn-primary">Xaridni boshlash</Link></div>;

  return (
    <div className="container checkout">
      <h2>Rasmiylashtirish</h2>
      <div className="steps"><span className={step>=1?'on':''}>1. Manzil</span><span className={step>=2?'on':''}>2. Yetkazish</span><span className={step>=3?'on':''}>3. To‘lov</span></div>

      <div className="checkout-grid">
        <div className="co-card glass">
          {step===1 && (
            <div className="co-step">
              <h3>Yetkazish manzili</h3>
              <input value={address.street} onChange={e=>setAddress({...address,street:e.target.value})} placeholder="Ko‘cha, uy" />
              <input value={address.city} onChange={e=>setAddress({...address,city:e.target.value})} placeholder="Shahar" />
              <input value={address.phone} onChange={e=>setAddress({...address,phone:e.target.value})} placeholder="Telefon" />
              <button className="btn-primary" onClick={()=>setStep(2)}>Davom etish →</button>
            </div>
          )}
          {step===2 && (
            <div className="co-step">
              <h3>Yetkazib berish</h3>
              <label className={`delivery ${delivery==='standard'?'active':''}`}><input type="radio" checked={delivery==='standard'} onChange={()=>setDelivery('standard')} /> <div><b>Standart — bepul</b><small>1-2 kun ichida</small></div></label>
              <label className={`delivery ${delivery==='express'?'active':''}`}><input type="radio" checked={delivery==='express'} onChange={()=>setDelivery('express')} /> <div><b>Tezkor — 20 000 so'm</b><small>24 soat ichida</small></div></label>
              <div style={{display:'flex',gap:10}}><button className="btn-outline" onClick={()=>setStep(1)}>Orqaga</button><button className="btn-primary" onClick={()=>setStep(3)}>Davom etish →</button></div>
            </div>
          )}
          {step===3 && (
            <div className="co-step">
              <h3>To‘lov</h3>
              <div className="delivery active"><b>Naqd / Karta / Muddat</b><small>Yetkazib berishda to‘lash</small></div>
              <div style={{display:'flex',gap:10}}><button className="btn-outline" onClick={()=>setStep(2)}>Orqaga</button><button className="btn-primary" onClick={submit}>Buyurtma berish • {payTotal.toLocaleString('uz-UZ')} so'm</button></div>
            </div>
          )}
        </div>

        <div className="co-summary glass">
          <h3>Buyurtma ({cart.items.length})</h3>
          {cart.items.map(i=> <div key={i.product._id} className="co-item"><span>{i.product.name.slice(0,32)} × {i.quantity}</span><span>{(i.product.price*i.quantity).toLocaleString('uz-UZ')}</span></div>)}
          <div className="co-row"><span>Oraliq</span><span>{total.toLocaleString('uz-UZ')} so'm</span></div>
          <div className="co-row"><span>Yetkazish</span><span>{delivery==='express'?'20 000':'Bepul'}</span></div>
          <div className="co-total">Jami: {payTotal.toLocaleString('uz-UZ')} so'm</div>
          <div className="co-month">12 oyga {Math.round(payTotal/12).toLocaleString('uz-UZ')} so‘mdan</div>
        </div>
      </div>
    </div>
  );
}
