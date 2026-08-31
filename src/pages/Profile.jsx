import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import './Profile.css';

export default function Profile(){
  const { user, updateUser } = useAuth();
  const { cart } = useCart();
  const [form,setForm]=useState({name:user?.name||'',email:user?.email||'',phone:user?.phone||''});
  const [msg,setMsg]=useState('');

  const save=(e)=>{
    e.preventDefault();
    updateUser(form);
    setMsg('Saqlandi ✓');
    setTimeout(()=>setMsg(''),1500);
  };

  if(!user) return null;

  return (
    <div className="container profile">
      <h2>Profil</h2>
      <div className="profile-grid">
        <div className="profile-card glass">
          <div className="avatar">{user.name[0]?.toUpperCase()}</div>
          <h3>{user.name}</h3>
          <p className="role-badge">Xaridor • {user.email}</p>
          <form onSubmit={save} style={{display:'flex',flexDirection:'column',gap:10,marginTop:10}}>
            <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Ism" />
            <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email" />
            <input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Telefon" />
            {msg && <div className="msg">{msg}</div>}
            <button className="btn-primary" type="submit">Saqlash</button>
          </form>
        </div>

        <div className="profile-stats glass">
          <div className="stat"><b>{cart.items.length}</b><span>Savatda</span></div>
          <div className="stat"><b>12</b><span>Yetkazildi</span></div>
          <div className="stat"><b>4.9</b><span>Reyting</span></div>
          <div style={{marginTop:12,background:'#f6f0ff',padding:12,borderRadius:12,fontSize:13}}>
            <b>BOZOR Premium</b><br/>Bepul yetkazish va qo‘shimcha chegirmalar siz uchun!
          </div>
        </div>
      </div>
    </div>
  );
}
